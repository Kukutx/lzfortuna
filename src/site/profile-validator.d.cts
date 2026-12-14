// Generated with the runtime validator. Do not edit directly.
import type { ErrorObject } from "ajv";
import type { SiteProfile } from "./schema.generated";

declare function validateProfile(data: unknown): data is SiteProfile;
declare namespace validateProfile {
  let errors: ErrorObject[] | null | undefined;
}
export = validateProfile;
