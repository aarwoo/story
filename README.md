# the programming language story
**design by me, cowork with Gemini**
## files initial like this
```
[title]-|gallery
        |story
```
`[title]` this story name\
`[title]/gallery` gallery for `[title]`\
`[title]/story` `story` code for `[title]`
## definition
### symbol (non-empty)
- `[file]` file name, excludes `\n`
- `[content]` text content, excludes `\n`
- `[name]` figure name, excludes `\n` and `:`
- `K` integer, 1 <= K <= 5
### image update
image      | z-index | height * width (landscape)
-----------|---------|---------------------------
background | 0       | 100% * 100%
figure     | 1       | 100% * 20%
foreground | 2       | 100% * 100%

update background to `/gallery/[file].webp`
```
,[file]
```
update background to pure black
```
,
```
update foreground to `/gallery/[file].webp`
```
'[file]
```
remove foreground
```
'
```
update the `K`-th figure from the left to\
`/gallery/[file].webp`, bounds to `[name]`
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
VO said `[content]`
```
?:[content]
```
### You fixed as POV saying
said `[content]`
```
^:[content]
```
said `[content]`\
then storyline continuous in relatived\
`story/[file].story`
- `[content]` relatived `[file]` in next line
- this statement only appear in the end of file
```
^:
[content]
 [file]
[content]
 [file]
...
```
### storyline
begins from `/story/index.story`
### runtime & semantics
- **perspective**: all stories are strictly in first-person POV (`You`)
- **initial state**: at `/story/index.story`, `background` is pure black; `figure` (`1..5`) and `foreground` are empty
- **state inheritance**: transitioning to `story/[file].story` via `^:` inherits current `background`, `foreground`, `figure` slots, and `[name]` bindings
- **figure binding**:
  - removing the `K`-th figure via `K` also unbinds its `[name]`
  - multiple bindings to the same `[name]` are not allowed
- **execution**: consecutive image update statements merge and apply together until the next saying statement or end of file
- **ending**: a `.story` file without a trailing `^:` branching statement ends the current storyline
- **formatting**: blank lines are discouraged; no comment syntax

