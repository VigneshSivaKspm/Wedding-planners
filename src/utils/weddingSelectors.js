export function getThemeById(themes, id) {
  return themes.find((t) => t.id === id) || themes[0];
}

export function getServicesByIds(services, ids = []) {
  return services.filter((s) => ids.includes(s.id));
}

export function getPortfolioByCategory(portfolio, category) {
  if (!category || category === 'All Love Stories') return portfolio;
  return portfolio.filter((item) => item.filterCategories?.includes(category));
}
