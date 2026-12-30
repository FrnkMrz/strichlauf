// Every motif has a file of its own in src/motive and enters itself here: its title, its drawings and the rules for its part in the story.
// Drawings are CC BY-NC 4.0, everything else is AGPL-3.0. What the rules mean is explained in docs/szenen-bauen.md.
const STORY_FIGURES={},STORY_THINGS={},STORY_RULES={},STORY_MOTIFS=[];
function motif(title,{figures={},things={},rules={}}){
  for(const [all,own] of [[STORY_FIGURES,figures],[STORY_THINGS,things],[STORY_RULES,rules]])for(const [name,what] of Object.entries(own)){
    if(name in all)throw new Error(`Den Namen ${name} gibt es schon (${title}).`);
    all[name]=what;
  }
  STORY_MOTIFS.push({title,file:motif.file,figures:Object.keys(figures),things:Object.keys(things),rules:Object.keys(rules)});
}
