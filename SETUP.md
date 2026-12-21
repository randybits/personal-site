## Setup

1. Get node.js v26 or higher and pnpm v12 or higher with your favorite package manager.
    - [node.js](https://nodejs.org/en/download)
    - [pnpm install guide](https://pnpm.io/installation)

2. Clone the repo:
```bash
git clone https://github.com/randybits/personal-site.git 
```

3. Install deps:
```bash
pn i --frozen-lockfile
```

4. Run in devMode:
```bash
pn dev
```

5. Build the static files:
```bash
pn build:server
```

6. Preview the prod build:
```bash
# default port = 3000
pn preview
```
