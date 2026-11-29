const blocks = [{"type": "rect", "x": 0, "y": 0, "w": 3370.3937007874015, "h": 2383.9370078740158, "fill": "#FFFFFF"}, {"type": "rect", "x": 0, "y": 0, "w": 3370.3937007874015, "h": 30, "fill": "#137F8C"}, {"type": "text", "x": 110, "y": 92, "w": 3040, "size": 34, "text": "STATS 201   /   DUKE KUNSHAN UNIVERSITY   /   STUDENT POSTER EXHIBITION", "color": "#137F8C", "weight": "Bold"}, {"type": "text", "x": 110, "y": 175, "w": 3090, "size": 96, "text": "[What did you find?]", "color": "#183642", "weight": "Bold"}, {"type": "text", "x": 112, "y": 340, "w": 3070, "size": 49, "text": "[Project title]    ·    [Presenters and authors in speaking order]", "color": "#49626B", "weight": "Regular"}, {"type": "rect", "x": 110, "y": 460, "w": 3150, "h": 4, "fill": "#BCCDD0"}, {"type": "text", "x": 110, "y": 525, "w": 960, "size": 62, "text": "Question & contribution", "color": "#137F8C", "weight": "Bold"}, {"type": "text", "x": 110, "y": 630, "w": 932, "size": 44, "text": "[Who is affected? What social science question does your study answer? What can readers learn?]", "color": "#183642", "weight": "Regular"}, {"type": "text", "x": 110, "y": 985, "w": 950, "size": 62, "text": "Data & method", "color": "#137F8C", "weight": "Bold"}, {"type": "text", "x": 110, "y": 1090, "w": 940, "size": 44, "text": "[Unit, source and period. Name the empirical purpose, baseline, comparison and assumptions.]", "color": "#183642", "weight": "Regular"}, {"type": "text", "x": 1160, "y": 525, "w": 2040, "size": 62, "text": "One result your visitor can verify", "color": "#356B99", "weight": "Bold"}, {"type": "rect", "x": 1160, "y": 634, "w": 2080, "h": 676, "fill": "#F0F6F5"}, {"type": "text", "x": 1280, "y": 864, "w": 1820, "size": 61, "text": "[Insert your verified figure here]", "color": "#49626B", "weight": "Bold"}, {"type": "text", "x": 1280, "y": 986, "w": 1780, "size": 38, "text": "[Show labeled axes, units, sample and a comparison.]", "color": "#49626B", "weight": "Regular"}, {"type": "text", "x": 1160, "y": 1350, "w": 2020, "size": 40, "text": "[Figure 1. Give the finding, unit, source and uncertainty or limitation.]", "color": "#183642", "weight": "Regular"}, {"type": "rect", "x": 110, "y": 1560, "w": 3150, "h": 4, "fill": "#BCCDD0"}, {"type": "text", "x": 110, "y": 1615, "w": 910, "size": 54, "text": "Limitation & next study", "color": "#A45D2C", "weight": "Bold"}, {"type": "text", "x": 110, "y": 1707, "w": 950, "size": 38, "text": "[Which conclusion remains uncertain? What feasible comparison would test it?]", "color": "#183642", "weight": "Regular"}, {"type": "text", "x": 1170, "y": 1615, "w": 2020, "size": 54, "text": "Code, data & references", "color": "#356B99", "weight": "Bold"}, {"type": "text", "x": 1170, "y": 1707, "w": 2010, "size": 38, "text": "[Full organization GitHub URL + commit/tag]\n[Full Hugging Face dataset URL + revision]\n[Primary sources for the figure and method]", "color": "#183642", "weight": "Regular"}, {"type": "rect", "x": 110, "y": 1950, "w": 3150, "h": 4, "fill": "#BCCDD0"}, {"type": "text", "x": 110, "y": 2010, "w": 940, "size": 45, "text": "Acknowledgements & roles", "color": "#137F8C", "weight": "Bold"}, {"type": "text", "x": 110, "y": 2080, "w": 930, "size": 34, "text": "[Credit permitted help and specific author contributions.]", "color": "#183642", "weight": "Regular"}, {"type": "text", "x": 1180, "y": 2010, "w": 940, "size": 45, "text": "Disclaimer & integrity", "color": "#137F8C", "weight": "Bold"}, {"type": "text", "x": 1180, "y": 2080, "w": 925, "size": 34, "text": "[Course-project disclaimer and pledge. Link to the full statement.]", "color": "#183642", "weight": "Regular"}, {"type": "text", "x": 2245, "y": 2010, "w": 970, "size": 45, "text": "Responsible AI & open science", "color": "#137F8C", "weight": "Bold"}, {"type": "text", "x": 2245, "y": 2080, "w": 955, "size": 34, "text": "[AI use or non-use, human checks, data terms, and rerun path.]", "color": "#183642", "weight": "Regular"}];
const colour = value => ({r:parseInt(value.slice(1,3),16)/255,g:parseInt(value.slice(3,5),16)/255,b:parseInt(value.slice(5),16)/255});
async function build() {
  const font = 'Inter';
  await Promise.all(['Regular','Bold'].map(style => figma.loadFontAsync({family:font,style})));
  const frame = figma.createFrame();
  frame.name = 'STATS 201 · A0 landscape poster';
  frame.resize(3370.3937007874015, 2383.9370078740158);
  frame.x = figma.viewport.center.x - frame.width / 2;
  frame.y = figma.viewport.center.y - frame.height / 2;
  frame.fills = [{type:'SOLID',color:{r:1,g:1,b:1}}];
  for (const block of blocks.slice(1)) {
    const node = block.type === 'text' ? figma.createText() : figma.createRectangle();
    frame.appendChild(node);
    node.name = block.text || 'Section rule or figure background';
    if (block.type === 'text') {
      node.fontName = {family:font,style:block.weight}; node.fontSize = block.size;
      node.textAutoResize = 'HEIGHT'; node.resize(block.w,block.size*1.3); node.characters = block.text;
      node.fills = [{type:'SOLID',color:colour(block.color)}];
    } else {
      node.resize(block.w,block.h); node.fills = [{type:'SOLID',color:colour(block.fill)}];
    }
    node.x = block.x; node.y = block.y;
  }
  frame.exportSettings = [{format:'PDF'}];
  figma.currentPage.selection = [frame]; figma.viewport.scrollAndZoomIntoView([frame]);
  figma.closePlugin('Your editable A0 poster frame is ready.');
}
build().catch(error => figma.closePlugin(String(error)));
