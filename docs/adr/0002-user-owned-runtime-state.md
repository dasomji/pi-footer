# 0002 · User-owned runtime state

Decision: Daniel, “Nutzer-Sache, n.a.”, [user-owned runtime configuration and output](https://github.com/dasomji/pi-footer/pull/2).

Runtime logins, keys, configuration and generated output belong to the user. Requiring this package to provision or relocate that state would cross the host/user boundary (`extensions/index.ts#piFooterExtension`). Developer and CI secrets, when needed, remain subject to Phase; this decision covers only user-owned runtime state.
