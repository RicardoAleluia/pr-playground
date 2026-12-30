# pr-playground

A mini command-line toolbox with zero dependencies. Each command is one file in `commands/`.

```sh
node bin/mini.js help
node bin/mini.js upper hello world
```

## Add a command

1. Create `commands/<name>.js` that exports `description` and `run(args)`. `run` returns the text to print.
2. Create `test/<name>.test.js`.
3. Run `npm test`.

The command is picked up automatically, so there is nothing to register.
