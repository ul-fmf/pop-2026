// Vtičnik MyST, ki angleške napise, ki jih MyST vstavi v vsebino, zamenja s slovenskimi.
// Rešitev ima privzeto naslov »Solution to Naloga 1«, po zamenjavi pa »Rešitev naloge 1«.

function zamenjajNaslovResitve(drevo) {
  const obisci = (vozlisce) => {
    if (vozlisce.type === 'solution') {
      const naslov = vozlisce.children?.[0];
      if (naslov?.type === 'admonitionTitle') {
        for (const otrok of naslov.children ?? []) {
          if (otrok.type === 'text' && otrok.value === 'Solution to ') {
            otrok.value = 'Rešitev naloge ';
          }
          if (otrok.type === 'crossReference' && !otrok.children?.length) {
            otrok.children = [{ type: 'text', value: '%s' }];
          }
        }
      }
    }
    (vozlisce.children ?? []).forEach(obisci);
  };
  obisci(drevo);
}

const plugin = {
  name: 'Slovenski napisi',
  transforms: [
    {
      name: 'slovenski-naslov-resitve',
      stage: 'document',
      plugin: () => (drevo) => zamenjajNaslovResitve(drevo),
    },
  ],
};

export default plugin;
