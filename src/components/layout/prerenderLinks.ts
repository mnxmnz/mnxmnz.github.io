import rules from './speculationRules.json';

const script = document.createElement('script');

script.type = 'speculationrules';
script.textContent = JSON.stringify(rules);

document.head.append(script);
