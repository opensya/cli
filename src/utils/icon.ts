export const themeColor = '\x1B[38;2;0;220;130m';

const icon2 = [
  `  .d88b.  d8888b. d88888b d8b   db .d8888. db    db  .d8b.   `,
  ` .8P  Y8. 88  \`8D 88'     888o  88 88'  YP \`8b  d8' d8' \`8b  `,
  ` 88    88 88oodD' 88ooooo 88V8o 88 \`8bo.    \`8bd8'  88ooo88  `,
  ` 88    88 88~~~   88~~~~~ 88 V8o88   \`Y8b.    88    88~~~88  `,
  ` \`8b  d8' 88      88.     88  V888 db   8D    88    88   88  `,
  `  \`Y88P'  88      Y88888P VP   V8P \`8888Y'    YP    YP   YP  `,
];

const icon3 = [
  `    ,88~-_   888~-_   888~~  888b    | ,d88~~\\ Y88b    /      e       `,
  `   d888   \\  888   \\  888___ |Y88b   | 8888     Y88b  /      d8b      `,
  `  88888    | 888    | 888    | Y88b  | \`Y88b     Y88b/      /Y88b     `,
  `  88888    | 888   /  888    |  Y88b |  \`Y88b,    Y8Y      /  Y88b    `,
  `   Y888   /  888_-~   888    |   Y88b|    8888     Y      /____Y88b   `,
  `    \`88_-~   888      888___ |    Y888 \\__88P'    /      /      Y88b  `,
];

export const OpensyaIcon = icon3
  .map((line) => line.split('').join(themeColor))
  .join('\n');
