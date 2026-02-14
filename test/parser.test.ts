import { describe, expect, it } from 'vitest';
import Parser from '../compiler/parser';

describe('parser sql features', () => {
  const parser = new Parser();

  it('parses group by and having in select statement', () => {
    const result = parser.parse(
      'select status,count from users group by status having count > 1 order by count desc limit 10'
    ) as Record<string, unknown>;

    expect(result).toMatchObject({
      groupBy: 'status',
      having: 'count > 1',
      order: [{ field: 'count', sequence: 'DESC' }],
      limit: '10'
    });
  });

  it('parses in operator in where clause', () => {
    const result = parser.parse(
      "select id from users where status in ('active','archived')"
    ) as Record<
      string,
      Array<Record<string, { attr: string; value: unknown }>>
    >;

    expect(result.where).toEqual([
      {
        status: {
          attr: 'in',
          value: ['active', 'archived']
        }
      }
    ]);
  });

  it('parses between operator in where clause', () => {
    const result = parser.parse(
      'select id from users where age between 20 and 30'
    ) as Record<
      string,
      Array<Record<string, { attr: string; value: unknown }>>
    >;

    expect(result.where).toEqual([
      {
        age: {
          attr: 'between',
          value: ['20', '30']
        }
      }
    ]);
  });

  it('parses is and is not with null in where clause', () => {
    const isNullResult = parser.parse(
      'select id from users where deletedAt is null'
    ) as Record<
      string,
      Array<Record<string, { attr: string; value: unknown }>>
    >;
    const isNotNullResult = parser.parse(
      'select id from users where deletedAt is not null'
    ) as Record<
      string,
      Array<Record<string, { attr: string; value: unknown }>>
    >;

    expect(isNullResult.where).toEqual([
      {
        deletedAt: {
          attr: '=',
          value: null
        }
      }
    ]);
    expect(isNotNullResult.where).toEqual([
      {
        deletedAt: {
          attr: '!=',
          value: null
        }
      }
    ]);
  });
});
