"""Config flow for Shutter Matic integration."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback

from .const import DOMAIN


class ShutterMaticConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Shutter Matic."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Zero-config: confirm and create entry."""
        if user_input is not None:
            return self.async_create_entry(title="Shutter Matic", data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: ConfigEntry,
    ) -> ShutterMaticOptionsFlow:
        """Get the options flow for this handler."""
        return ShutterMaticOptionsFlow()


class ShutterMaticOptionsFlow(OptionsFlow):
    """Redirect to config panel."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Show link to panel."""
        if user_input is not None:
            return self.async_create_entry(title="", data=self.config_entry.options)
        return self.async_show_form(step_id="init")
