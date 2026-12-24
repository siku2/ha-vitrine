{ lib, ephemerisInputs, ... }:

let
  # Bundled from Home Assistant.
  haFrontend = [
    "src/testing/ha-frontend/frontend.js"
    "src/testing/ha-frontend/theme.css"
  ];
  repositoryAdmin = {
    actorType = "RepositoryRole";
    actorId = 5;
  };
  # siku2-bot, the GitHub App the workflows act as
  bot = {
    actorType = "Integration";
    actorId = 1292334;
  };
in
{
  perSystem =
    { config, pkgs, ... }:
    {
      treefmt.programs.oxfmt = {
        enable = true;
        # The oxfmt from package-lock.json, like oxlint.
        package = pkgs.writeShellScriptBin "oxfmt" ''
          exec ${config.ephemeris.typescript.node}/bin/node ${config.ephemeris.typescript.dependencies}/node_modules/oxfmt/bin/oxfmt "$@"
        '';
        includes = [
          "*.ts"
          "*.js"
          "*.json"
          "*.css"
          "*.html"
        ];
      };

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
      github = {
        visibility = "public";
        defaultBranch = "main";
        topics = [
          "ephemeris"
          "hacs"
          "home-assistant"
          "lovelace"
        ];
        hasIssues = true;
        hasProjects = false;
        hasWiki = false;
        hasPullRequests = true;
        hasDiscussions = false;
        pullRequestCreationPolicy = "all";
        isTemplate = false;
        allowSquashMerge = true;
        allowMergeCommit = false;
        allowRebaseMerge = true;
        allowAutoMerge = true;
        deleteBranchOnMerge = true;
        allowUpdateBranch = true;
        squashMergeCommitTitle = "COMMIT_OR_PR_TITLE";
        squashMergeCommitMessage = "COMMIT_MESSAGES";
        mergeCommitTitle = "MERGE_MESSAGE";
        mergeCommitMessage = "PR_TITLE";
        archived = false;
        webCommitSignoffRequired = false;
        immutableReleases = true;

        actions = {
          permissions.shaPinningRequired = true;
          workflow = { };
        };

        security = {
          vulnerabilityAlerts = false;
          automatedSecurityFixes = false;
        };

        rulesets.rulesets.main = {
          bypassActors = [
            repositoryAdmin
            bot
          ];
          rules = {
            deletion = true;
            nonFastForward = true;
            requiredLinearHistory = true;
            pullRequest = {
              requiredApprovingReviewCount = 0;
              dismissStaleReviewsOnPush = true;
              allowedMergeMethods = [
                "squash"
                "rebase"
              ];
            };
            requiredStatusChecks.strictRequiredStatusChecksPolicy = true;
          };
        };
      };
    };

    release.github.tagRuleset.bypassActors = [
      repositoryAdmin
      bot
    ];

    license.enable = true;
    gitignore.enable = true;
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
    nix = {
      enable = true;
      formatter.enable = true;
    };
    paths = lib.genAttrs haFrontend (_: {
      format = false;
    });
    typos = {
      enable = true;
      default.extendWords.hass = "hass";
      # Translations aren't English.
      files.extendExclude = [
        "src/i18n/*.ts"
        "!src/i18n/en.ts"
        "!src/i18n/index.ts"
      ]
      ++ haFrontend;
    };
    vale = {
      enable = true;
      basedOnStyles = [ "ai-tells" ];
      exclude = haFrontend;
    };

    commitMessage = {
      enable = true;
      format = "conventional";
    };

    typescript = {
      enable = true;
      node.version = 26;
      storybook.enable = true;
      checks.e2e = { };
      playwright = {
        enable = true;
        version = "1.64.1";
        packages = [ "@playwright/test" ];
        scripts = [ "e2e" ];
        browsers = [ "chromium" ];
      };
      npmrc = {
        save-exact = true;
        engine-strict = true;
      };
    };

    runners."ubuntu-26.04".system = "x86_64-linux";
    workflowDefaults.runsOn = "ubuntu-26.04";
    # GITHUB_TOKEN covers local runs with `GITHUB_TOKEN=$(gh auth token)`.
    credentials.forge = [
      {
        githubApp = {
          appId.variable = "EPHEMERIS_APP_ID";
          privateKey.secret = "EPHEMERIS_APP_PRIVATE_KEY";
          permissions = {
            administration = "write";
            contents = "write";
            pullRequests = "write";
            workflows = "write";
          };
        };
      }
      { value.environment = "GITHUB_TOKEN"; }
    ];

    checkWorkflow = {
      enable = true;
      name = "Pull request";
      gate.enable = true;
      requiredRule = "main";
    };
    # Marketplace (former HACS) repository validation.
    actions.hacs = {
      source.repository = {
        host = "github.com";
        owner = "hacs";
        name = "action";
      };
      version = "22.5.0";
      digest = "d556e736723344f83838d08488c983a15381059a";
      data = {
        pin = "https://github.com/hacs/action@d556e736723344f83838d08488c983a15381059a";
        inputs = {
          category = {
            description = "The category of repository";
            default = null;
            required = true;
          };
          ignore = {
            description = "A space separated list of ignored checks";
            default = "";
            required = false;
          };
          comment = {
            description = "Post a comment to the PR with the result of the checks";
            default = "true";
            required = false;
          };
        };
        outputs = { };
      };
    };
    workflows.marketplace = {
      name = "Marketplace";
      "on" = {
        pull_request = { };
        push.branches = [ "main" ];
        workflow_dispatch = { };
      };
      permissions.contents = "read";
      jobs.validate = {
        name = "Validate";
        steps = [
          {
            name = "Validate repository";
            action.hacs = {
              category = "plugin";
              # The README has no screenshots yet.
              ignore = "images";
              comment = "false";
            };
          }
        ];
      };
    };

    releaseWorkflow.enable = true;
    repositoryWorkflow.enable = true;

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
        versioning = "calver";
        automaticBump = "patch";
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
