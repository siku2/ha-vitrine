{
  inputs = {
    ephemeris.url = "git+https://git.inomo.app/inonix/ephemeris";
  };

  outputs =
    inputs@{ ephemeris, ... }:
    ephemeris.lib.mkFlake { inherit inputs; } {
      imports = [
        ephemeris.flakeModules.default
        ./ephemeris.nix
      ];
    };
}
