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
## definition (for each lines)
### symbol
- `[name]` file name, excludes `\n`
- `[content]` text content, excludes `\n`
### image update
image      | z-index | size
-----------|---------|------
background | 0       | full
figure     | 1       | half
foreground | 2       | full

update background to `/gallery/[name].jpg`
```
_ [name]
```
update foreground to `/gallery/[name].jpg`
```

```
