const { exec, spawn } = require("child_process");

const action = process.argv[2]; // action (build or submit)

if (action === "build") {
  const platform = process.argv[3]; // platform (ios or android)
  const profile = process.argv[4]; // build profile (dev, prod, simulator)
  const localFlag = process.argv[5] === "local" ? ["--local"] : []; // local (optional)

  if (!["ios", "android", "all"].includes(platform)) {
    console.error("Please specify a valid platform: ios, android or all.");
    process.exit(1);
  }

  if (!["dev", "prod", "simulator"].includes(profile)) {
    console.error("Please specify a valid profile: dev, prod, or simulator.");
    process.exit(1);
  }

  const commandArgs = [
    "build",
    "--platform",
    platform,
    "--profile",
    profile,
    ...localFlag,
    // "--non-interactive",
  ];

  const buildProcess = spawn("eas", commandArgs, { stdio: "inherit" });

  buildProcess.on("close", (code) => {
    console.log(`eas build process for ${platform} exited with code ${code}`);
  });
} else if (action === "submit") {
  const platform = process.argv[3];
  const submit = spawn("eas", ["submit", "--platform", platform], {
    stdio: "inherit",
  });
  submit.on("close", (code) => {
    console.log(`eas submit process exited with code ${code}`);
  });
} else {
  console.error("Please specify a valid action: build or submit.");
  process.exit(1);
}
