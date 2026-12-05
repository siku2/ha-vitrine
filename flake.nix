{
  inputs = {
    ephemeris.url = "git+https://codeberg.org/inomotech/ephemeris";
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
