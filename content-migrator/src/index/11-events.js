import { readFileSync } from 'fs';
import YAML from 'js-yaml';
import { join } from 'path';
import { formatDate, formatMarkdownLink, formatUrl, index, INDEXES, readIndex, removeNullishProps, writeMinifiedJSON } from './utils.js';

const PEOPLE_FIELDS = ['organizers', 'attendees', 'presenters', 'instructors'];

function getTypeOptions(config) {
  const collection = config.collections.find((c) => c.name === 'event');
  const typeField = collection.fields.find((f) => f.name === 'type');
  return typeField.options;
}

function getMediaTypeLabels(config) {
  const collection = config.collections.find((c) => c.name === 'event');
  const mediaField = collection.fields.find((f) => f.name === 'media');
  const typeField = mediaField.fields.find((f) => f.name === 'type');
  return Object.fromEntries(typeField.options.map(({ label, value }) => [value, label]));
}

function formatLocation(location) {
  if (!location) {
    return '';
  }

  const { venue, street, city, state, postcode, country, raw } = location;
  const parts = [];
  if (venue) {
    parts.push(venue, ', ');
  }
  if (street) {
    parts.push(street, ', ');
  }
  if (city) {
    parts.push(city, ', ');
  }
  if (state) {
    parts.push(state);
    if (postcode) {
      parts.push(' ', postcode);
    }
    parts.push(', ');
  }
  if (country) {
    parts.push(country);
  }

  if (parts.length === 0 && raw) {
    parts.push(raw);
  } else if (parts[parts.length - 1] === ', ') {
    parts.pop();
  }

  return parts;
}

function formatMedia(slug, media, mediaTypeLabels) {
  const links = (media ?? [])
    .filter((entry) => entry.url)
    .map((entry) => formatMarkdownLink(mediaTypeLabels[entry.type] ?? entry.type, formatUrl(slug, 'events', entry.url)));
  return links.length > 0 ? ['\n\n', links.join(' | ')] : '';
}

function buildDescription(item, mediaTypeLabels) {
  const { slug, title, link, dateStart, dateEnd, location, media } = item;
  const linkUrl = formatUrl(slug, 'events', link);
  const dateOptions = { year: 'numeric', month: 'short', day: 'numeric' };

  const description = [
    formatMarkdownLink(title, linkUrl),
    '\n\n',
    dateEnd && dateEnd !== dateStart ? [formatDate(dateStart, dateOptions), ' - ', formatDate(dateEnd, dateOptions)] : formatDate(dateStart, dateOptions),
    location ? [' | ', formatLocation(location)] : '',
    formatMedia(slug, media, mediaTypeLabels),
  ];

  return description.flat(10).join('').trim();
}

export function writeEventsIndex() {
  const events = readIndex('events');
  const config = YAML.load(readFileSync('../admin/config.yml', 'utf-8'));
  const mediaTypeLabels = getMediaTypeLabels(config);

  const entries = events.map((item) => {
    if (!item.dateStart) {
      return undefined;
    }

    const { slug, type, title, link, dateStart, dateEnd, thumbnail, featured, projects, organizedByCns } = item;
    const people = PEOPLE_FIELDS.flatMap((field) => item[field] ?? []);

    return removeNullishProps({
      slug,
      category: 'event',
      type,
      title,
      link: formatUrl(slug, 'events', link) || undefined,
      dateStart: formatDate(dateStart),
      dateEnd: formatDate(dateEnd ?? dateStart),
      thumbnail: formatUrl(slug, 'events', thumbnail) || undefined,
      description: buildDescription(item, mediaTypeLabels),
      people: people.length > 0 ? people : undefined,
      featured,
      projects,
      organizedByCns,
    });
  });

  writeMinifiedJSON(
    join(INDEXES, 'app-events.json'),
    entries.filter((item) => !!item),
  );
}

export function writeEventTypesIndex() {
  const config = YAML.load(readFileSync('../admin/config.yml', 'utf-8'));
  writeMinifiedJSON(join(INDEXES, 'app-event-types.json'), getTypeOptions(config));
}

index('events/**/data.yaml', 'events.json');
writeEventsIndex();
writeEventTypesIndex();
