// Generated from manifest.json by scripts/plugin-contracts.mjs. Do not edit.

export interface MapOptions {
  /**
   * The section's heading; a localised “Where we are” by default.
   */
  title?: string;
  /**
   * A sentence under the heading, such as parking or public transport.
   */
  intro?: string;
  /**
   * home: only on the home page. all: on every page.
   */
  show?: "home" | "all";
  /**
   * The places to show. location names a store location, whose name, address and hours are used; a place without one names its own.
   *
   * @minItems 1
   * @maxItems 12
   */
  places:
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ]
    | [
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
        (
          | {
              [k: string]: unknown;
            }
          | {
              [k: string]: unknown;
            }
        ) & {
          /**
           * The id of a store location.
           */
          location?: string;
          name?: string;
          /**
           * One line, for a place that is not a store location.
           */
          address?: string;
          /**
           * Such as which entrance or where to park.
           */
          note?: string;
          latitude: number;
          longitude: number;
          zoom?: number;
        } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          } & (
            | {
                [k: string]: unknown;
              }
            | {
                [k: string]: unknown;
              }
          ) & {
            /**
             * The id of a store location.
             */
            location?: string;
            name?: string;
            /**
             * One line, for a place that is not a store location.
             */
            address?: string;
            /**
             * Such as which entrance or where to park.
             */
            note?: string;
            latitude: number;
            longitude: number;
            zoom?: number;
          },
      ];
  /**
   * Which maps apps the directions links open.
   *
   * @minItems 1
   */
  directions?: ["google" | "apple" | "osm", ...("google" | "apple" | "osm")[]];
  /**
   * Replaces any of the built-in Italian, English or Chinese wording.
   */
  copy?: {
    title?: string;
    load?: string;
    loadNote?: string;
    always?: string;
    directions?: string;
    hours?: string;
    mapOf?: string;
  };
}

export const optionDefaults = {
  show: "home",
  directions: ["google", "apple"],
} satisfies Partial<MapOptions>;
