import appConfig from "../../../../vex.json"

const defaultsConfig = {
    /**
     * Keep `id` as a literal (`as const`) so Eden Treaty and `createAssets`
     * preserve exact route prefix types (`/<id>/assets`). Must match `vex.json`.
     */
    id: "vex" as const,
    name: appConfig.name,
    shortName: appConfig.shortName,
    version: appConfig.version,
    description: appConfig.description,
    gradient: appConfig.gradient,
    next: appConfig.next,
    elysia: appConfig.elysia,
    rateLimit: appConfig.rateLimit,
}

export { defaultsConfig }
