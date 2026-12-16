export function filterWeddingDiscovery(
  { weddingStyle, venuePreference, guestCount, planningSupport },
  { themes, venues, services, portfolio }
) {
  const isDefault = (val) => !val || val === 'Exploring Options' || val === 'Not Yet Decided';

  const matchedThemes = themes.filter((theme) => {
    if (isDefault(weddingStyle)) return true;
    return theme.suitableStyles?.includes(weddingStyle);
  });

  const matchedVenues = venues.filter((venue) => {
    if (isDefault(venuePreference)) return true;
    return (
      venue.category === venuePreference ||
      venue.aliases?.includes(venuePreference)
    );
  });

  const matchedServices = services.filter((service) => {
    if (isDefault(planningSupport)) return true;
    return (
      service.supportTags?.includes(planningSupport) ||
      service.title.toLowerCase().includes(planningSupport.toLowerCase())
    );
  });

  const matchedPortfolio = portfolio.filter((item) => {
    const styleOk = isDefault(weddingStyle) || item.discoveryStyles?.includes(weddingStyle);
    const guestOk = isDefault(guestCount) || item.guestBrackets?.includes(guestCount);
    return styleOk && guestOk;
  });

  return {
    themes: matchedThemes,
    venues: matchedVenues,
    services: matchedServices,
    portfolio: matchedPortfolio,
  };
}
