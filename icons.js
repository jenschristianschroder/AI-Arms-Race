const lines = {
  games: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  expand: 'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5',
  book: 'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3z M12 6v14',
  cam: 'M2 7h13v11H2z M15 10l6-3v11l-6-3',
  chip: 'M6 6h12v12H6z M9 2v4m5-4v4M9 18v4m5-4v4M2 9h4m-4 5h4m12-5h4m-4 5h4 M10 10h4v4h-4z',
  bolt: 'M13 2L5 14h6l-1 8 10-14h-7z',
  arrow: 'M3 12h16m-6-6 6 6-6 6', chev: 'm9 6 6 6-6 6',
  broadcast: 'M3 10v5h5l10 4V5L8 10z M8 15l2 5H6l-2-5 M21 9v6',
  shop: 'M3 8l2-5h14l2 5v4l-3 2-3-2-3 2-3-2-3 2-3-2z M5 14v7h14v-7 M9 21v-5h5v5',
  trophy: 'M7 3h10v5c0 8-10 8-10 0z M7 5H3v3l5 4m9-7h4v3l-5 4 M12 14v5m-5 2h10',
  flag: 'M5 21V3m1 1h12l-3 4 3 4H6',
  plus: 'M12 5v14M5 12h14', trend: 'M2 18l7-7 4 3 8-10m-7 0h7v7',
  muted: 'M3 9h4l5-4v14l-5-4H3z M16 9l5 6m0-6-5 6',
  volume: 'M3 9h4l5-4v14l-5-4H3z M16 8q5 4 0 8m3-11q8 7 0 14'
};
export const icon = key => '<span aria-hidden="true" class="icon"><svg viewBox="0 0 24 24"><path d="'+lines[key]+'"/></svg></span>';
