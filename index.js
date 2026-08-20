import jsonfile from "jsonfile";
import moment from "moment";
import random from "random";
import { execFileSync } from "child_process";

const path = "./data.json";

// Membuat tanggal random antara 1–365 hari yang lalu
function randomPastDate() {
  const daysAgo = random.int(1, 365);

  return moment()
    .subtract(daysAgo, "days")
    .set({
      hour: random.int(8, 22),
      minute: random.int(0, 59),
      second: random.int(0, 59),
    })
    .format();
}

function git(...args) {
  execFileSync("git", args, {
    stdio: "inherit",
  });
}

function makeCommit(n) {
  if (n === 0) {
    console.log("\nSelesai!");
    return;
  }

  const date = randomPastDate();

  const data = {
    commit: n,
    date,
  };

  jsonfile.writeFileSync(path, data, { spaces: 2 });

  console.log(`Commit ${n}: ${date}`);

  git("add", "data.json");

  // Author date DAN committer date dibuat sama.
  process.env.GIT_AUTHOR_DATE = date;
  process.env.GIT_COMMITTER_DATE = date;

  git("commit", "-m", `Test commit ${n}`);

  makeCommit(n - 1);
}

makeCommit(10);