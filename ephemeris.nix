{ lib, ephemerisInputs, ... }:

{
  perSystem =
    { config, ... }:
    {
      ephemeris.vale.styles = [ "${ephemerisInputs.vale-ai-tells}/styles" ];

      packages.ha-vitrine = config.ephemeris.typescript.mkDerivation {
        pname = "ha-vitrine";
        buildPhase = "npm run build";
        installPhase = ''
          mkdir -p "$out"
          cp dist/ha-vitrine.js "$out/"
        '';
      };
    };

  ephemeris = {
    project = {
      title = "Vitrine";
      description = "Custom dashboard cards for Home Assistant.";
      license = lib.licenses.mit;
      copyright = "Copyright (c) Simon Berger";
    };

    repository = {
      branch = "main";
      remote = {
        host = "github.com";
        owner = "siku2";
        name = "ha-vitrine";
      };
    };

    license.enable = true;
    gitignore = {
      enable = true;
      entries = [ "/dist/" ];
    };
    direnv.enable = true;
    readme = {
      enable = true;
      mode = "partial";
      selections = [
        {
          select.heading.level = 1;
          builtin = "title";
        }
        {
          select.marker.name = "description";
          builtin = "description";
        }
        {
          select.marker.name = "license";
          builtin = "license";
        }
      ];
    };
    nix.enable = true;
    typos.enable = true;
    vale = {
      enable = true;
      basedOnStyles = [ "ai-tells" ];
    };

    commitMessage = {
      enable = true;
      format = "conventional";
    };

    typescript = {
      enable = true;
      node.version = 26;
      npmrc = {
        save-exact = true;
        engine-strict = true;
      };
    };

    runners."ubuntu-26.04".system = "x86_64-linux";
    workflowDefaults.runsOn = "ubuntu-26.04";
    credentials.forge = [ { value.secret = "GITHUB_TOKEN"; } ];

    checkWorkflow = {
      enable = true;
      name = "Pull request";
    };
    releaseWorkflow.enable = true;

    release = {
      enable = true;
      commitSubject = "chore(release): {version}";
      units.ha-vitrine = {
        target.npm = {
          manifest = "package.json";
          publish = false;
        };
        tagPrefix = "v";
        changelog = "CHANGELOG.md";
      };
      artifacts.ha-vitrine.bundle.asset = {
        package = "ha-vitrine";
        output = "ha-vitrine.js";
        filename = "ha-vitrine.js";
        format = "js";
      };
    };
  };
}
