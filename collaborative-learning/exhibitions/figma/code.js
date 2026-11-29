const blocks = [
  {
    "kind": "rect",
    "group": "Header",
    "name": "Accent",
    "x": 0,
    "y": 0,
    "w": 1189,
    "h": 7,
    "color": "#096870"
  },
  {
    "kind": "text",
    "group": "Header",
    "name": "Project title",
    "x": 37,
    "y": 25,
    "w": 1114,
    "h": 41.79005555555555,
    "size": 97,
    "text": "[Project title]",
    "bold": true,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Header",
    "name": "Authors and affiliations",
    "x": 40,
    "y": 76,
    "w": 1100,
    "h": 18.894777777777772,
    "size": 42,
    "text": "[Author names in agreed order] · [Affiliations or contact details, if applicable]",
    "bold": false,
    "color": "#3C5860",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Header",
    "name": "Acknowledgements and author contributions",
    "x": 40,
    "y": 110,
    "w": 1110,
    "h": 18.894777777777772,
    "size": 42,
    "text": "Acknowledgements and author contributions",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Header",
    "name": "Credits and roles prompt",
    "x": 40,
    "y": 134,
    "w": 1103,
    "h": 16.39711111111111,
    "size": 36,
    "text": "[Credit contributors and sources of support. State what each author did.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "rect",
    "group": "Header",
    "name": "Header rule",
    "x": 40,
    "y": 169,
    "w": 1109,
    "h": 1.4,
    "color": "#B7D0D2"
  },
  {
    "kind": "text",
    "group": "Question and method",
    "name": "Research question",
    "x": 40,
    "y": 189,
    "w": 306,
    "h": 21.392444444444443,
    "size": 48,
    "text": "Research question",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Question and method",
    "name": "Question prompt",
    "x": 40,
    "y": 218,
    "w": 302,
    "h": 33.048222222222215,
    "size": 38,
    "text": "[What question does the project address? Who\nhas a reason to care about the answer?]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Question and method",
    "name": "Evidence and method",
    "x": 40,
    "y": 326,
    "w": 312,
    "h": 21.392444444444443,
    "size": 48,
    "text": "Evidence and method",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Question and method",
    "name": "Evidence and method prompt",
    "x": 40,
    "y": 355,
    "w": 299,
    "h": 48.86677777777776,
    "size": 38,
    "text": "[Describe the evidence, its source and the unit of\nanalysis. Explain the approach and what you\ncompare.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Finding and figure",
    "name": "Main finding",
    "x": 386,
    "y": 189,
    "w": 760,
    "h": 21.392444444444443,
    "size": 48,
    "text": "Main finding",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Finding and figure",
    "name": "Finding prompt",
    "x": 386,
    "y": 217,
    "w": 763,
    "h": 16.813388888888888,
    "size": 37,
    "text": "[State one finding in a sentence. If the analysis is ongoing, name the result you are testing.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "rect",
    "group": "Finding and figure",
    "name": "Replaceable figure area",
    "x": 386,
    "y": 264,
    "w": 763,
    "h": 173,
    "color": "#EAF3F2"
  },
  {
    "kind": "text",
    "group": "Finding and figure",
    "name": "Insert a figure",
    "x": 410,
    "y": 306,
    "w": 704,
    "h": 24.722666666666665,
    "size": 56,
    "text": "[Insert your figure, table, or other evidence]",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Finding and figure",
    "name": "Guide to evidence",
    "x": 410,
    "y": 347,
    "w": 710,
    "h": 16.39711111111111,
    "size": 36,
    "text": "[Label the comparison, units, and source so a visitor can read it.]",
    "bold": false,
    "color": "#3C5860",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Finding and figure",
    "name": "Caption prompt",
    "x": 386,
    "y": 451,
    "w": 758,
    "h": 15.980833333333331,
    "size": 35,
    "text": "[Caption. Explain what to notice, who or what was observed, and the main uncertainty.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "rect",
    "group": "Interpretation and resources",
    "name": "Evidence rule",
    "x": 40,
    "y": 511,
    "w": 1109,
    "h": 1.4,
    "color": "#B7D0D2"
  },
  {
    "kind": "text",
    "group": "Interpretation and resources",
    "name": "Limitations and next steps",
    "x": 40,
    "y": 532,
    "w": 520,
    "h": 21.392444444444443,
    "size": 48,
    "text": "Limitations and next steps",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Interpretation and resources",
    "name": "Roadmap prompt",
    "x": 40,
    "y": 565,
    "w": 495,
    "h": 32.215666666666664,
    "size": 37,
    "text": "[Where might the conclusion change? Give one feasible next test and explain what\nit would teach you.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Interpretation and resources",
    "name": "Materials and references",
    "x": 600,
    "y": 532,
    "w": 550,
    "h": 21.392444444444443,
    "size": 48,
    "text": "Materials and references",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Interpretation and resources",
    "name": "Sources prompt",
    "x": 600,
    "y": 565,
    "w": 544,
    "h": 31.383111111111106,
    "size": 36,
    "text": "[Link to the report, versioned data and code as applicable. Cite the main sources and the\ncreator or license of each reused visual.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "rect",
    "group": "Research statements",
    "name": "Statements rule",
    "x": 40,
    "y": 668,
    "w": 1109,
    "h": 1.4,
    "color": "#B7D0D2"
  },
  {
    "kind": "text",
    "group": "Research statements",
    "name": "Disclaimer and integrity",
    "x": 40,
    "y": 692,
    "w": 510,
    "h": 18.894777777777772,
    "size": 42,
    "text": "Disclaimer and integrity",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Research statements",
    "name": "Disclaimer prompt",
    "x": 40,
    "y": 722,
    "w": 498,
    "h": 28.052888888888884,
    "size": 32,
    "text": "[State the scope of the project. Give the applicable disclaimer and the authors’ integrity\nstatement.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Research statements",
    "name": "Responsible AI and open science",
    "x": 600,
    "y": 692,
    "w": 550,
    "h": 18.894777777777772,
    "size": 42,
    "text": "Responsible AI and open science",
    "bold": true,
    "color": "#096870",
    "leading": 1.18
  },
  {
    "kind": "text",
    "group": "Research statements",
    "name": "Statement prompt",
    "x": 600,
    "y": 722,
    "w": 540,
    "h": 14.731999999999998,
    "size": 32,
    "text": "[Describe AI use or non-use, human checks, and the access or reuse terms for materials.]",
    "bold": false,
    "color": "#19363D",
    "leading": 1.18
  }
];
const toPt = 72 / 25.4;
const paint = hex => [{type:'SOLID',color:{
  r:parseInt(hex.slice(1,3),16)/255,
  g:parseInt(hex.slice(3,5),16)/255,
  b:parseInt(hex.slice(5,7),16)/255
}}];
async function createPoster() {
  const fonts = await figma.listAvailableFontsAsync();
  const family = ['Nunito','Inter','Arial'].find(name =>
    ['Regular','Bold'].every(style => fonts.some(f => f.fontName.family===name && f.fontName.style===style)));
  await Promise.all(['Regular','Bold'].map(style => figma.loadFontAsync({family,style})));
  const poster = figma.createFrame();
  poster.name = 'A0 landscape · editable research poster';
  poster.resize(1189*toPt,841*toPt);
  poster.fills = paint('#FFFFFF');
  for (const group of new Set(blocks.map(x=>x.group))) {
    const members=blocks.filter(x=>x.group===group);
    const layers=[];
    for (const b of members) {
      const node = b.kind==='rect' ? figma.createRectangle() : figma.createText();
      poster.appendChild(node);
      node.name=b.name;
      node.fills=paint(b.color);
      if (b.kind==='text') {
        node.fontName={family,style:b.bold?'Bold':'Regular'};
        node.fontSize=b.size;
        node.lineHeight={unit:'PIXELS',value:b.size*b.leading};
        node.characters=b.text;
      }
      node.resize(b.w*toPt,b.h*toPt);
      if (b.kind==='text') node.textAutoResize='HEIGHT';
      node.x=b.x*toPt; node.y=b.y*toPt;
      layers.push(node);
    }
    figma.group(layers,poster).name=group;
  }
  poster.exportSettings=[{format:'PDF'}];
  figma.currentPage.selection=[poster];
  figma.viewport.scrollAndZoomIntoView([poster]);
  figma.closePlugin('Your editable A0 poster is ready.');
}
createPoster().catch(e=>figma.closePlugin(String(e)));
