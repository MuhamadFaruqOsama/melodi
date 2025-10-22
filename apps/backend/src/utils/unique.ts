import { DiscordSnowflake } from '@sapphire/snowflake'

export function snowflake(): bigint {
  return DiscordSnowflake.generate()
}
