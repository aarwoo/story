# the programming language story
**design by me, cowork with Gemini, Claude**
## files initial like this
```
[title]-|gallery
        |story
        |main.js
```
`[title]` this story name\
`[title]/gallery` gallery for `[title]`\
`[title]/story` `story` code for `[title]`\
`[title]/main.js` script for `[title]`
## definition
### symbol (non-empty)
- `[file]` file name, excludes `|` and `\n`
- `[content]` template content, excludes `\n`
  - `$$` in `[content]` is `$`
  - `$[JSON]$` in `[content]` is returned\
    string value of passing `[JSON]` into\
    function `info` in `main.js`, if returned
    non-string, type error
- `[JSON]` JSON, excludes `$` and `\n`
- `[name]` figure name, excludes `\n` and `:`
- `K` integer, 1 <= K <= 5
### image update
image      | z-index | height * width (landscape)
-----------|---------|---------------------------
background | < 0     | 100% * 100%
figure     | = 0     | 100% * 20%
foreground | > 0     | 100% * 100%

update background to\
combined `/gallery/[file].webp` from the left\
view as from the bottom
```
,[file]|[file]|...|[file]
```
update background to pure black
```
,
```
update foreground to\
combined `/gallery/[file].webp` from the left\
view as from the bottom
```
'[file]|[file]|...|[file]
```
remove foreground
```
'
```
update the `K`-th figure from the left to\
`/gallery/[file].webp`, binds to `[name]`,\
if `[name]` already binded, delete old\
before binds new
```
K[name]:[file]
```
remove the `K`-th figure from the left
```
K
```
### others saying
`[name]` said `[content]`,\
highlights bounded figure if exist
```
@[name]:[content]
```
### You fixed as POV saying
said `[content]`
```
^:[content]
```
said `[content]`\
then storyline continuous in relatived\
random one of `story/[file].story`
- `[content]` relatived `[file]` in next line
- this statement only appear in the end of file
```
^:
[content]
 [file]|[file]|...|[file]
[content]
 [file]|[file]|...|[file]
...
```
### script
update info via passing `[JSON]`\
into function `update` in `main.js`
```
>[JSON]
```
passing `[JSON]` into\
function `check` in `main.js`,\
once it got true, storyline continuous in\
relatived random one of `story/[file].story`;\
or it got false, skip;\
otherwise type error
- `[JSON]` relatived `[file]` in next line
- this statement only appear in the end of file
```
>
[JSON]
 [file]|[file]|...|[file]
[JSON]
 [file]|[file]|...|[file]
...
```
### storyline
begins from `/story/index.story`
### runtime & semantics
- **perspective**: all stories are strictly in first-person POV (`You`)
- **initial state**: at `/story/index.story`, `background` is pure black; `figure` (`1..5`) and `foreground` are empty
- **state inheritance**: transitioning to `story/[file].story` via `^:` or `>` inherits current `background`, `foreground`, `figure` slots, `[name]` bindings, and `main.js` script state
- **figure binding**:
  - removing the `K`-th figure via `K` also unbinds its `[name]`
  - multiple bindings to the same `[name]` are not allowed (`K[name]:[file]` unbinds any previous slot holding `[name]` first)
- **execution**: consecutive image update statements and `>[JSON]` script updates merge and apply together in order until the next saying statement, branching statement (`^:` or `>`), or end of file (including when no saying follows)
- **ending**: a `.story` file without a trailing branching statement (`^:` or `>`), or where all `>` conditions return `false`, ends the current storyline while preserving the final stage visuals
- **formatting**: blank lines are discouraged; no comment syntax
