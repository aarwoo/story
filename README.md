# the programming language story
## files
files initial like this:
```
[name]-|gallery
       |story
```
`[name]` the story name\
`[name]/gallery` gallery for `[name]`, like backgrounds, figures\
`[name]/story` text content, or `story` code for `[name]`
## definition
### symbol
- `[file]` is file name, excludes `:`, `\n`, `^`
- `[text]` is text content, excludes `\n`,
- `[type name]` is `[type]`, refers it by `[name]`
### for each line
- using `gallery/[scene].jpg` as whole background
```
$[file scene]
```
