export function resolveMoodboardVisuals(state, { themes, venues, floralStyles, stageDesigns, lightingStyles, stationeryStyles, moodboardAssets }) {
  const theme = themes.find((t) => t.id === state.themeId) || themes[0];
  const venue = venues.find((v) => v.name === state.venueAtmosphere) || venues[0];
  const floral = floralStyles.find((f) => f.name === state.floralStyle) || floralStyles[0];
  const stage = stageDesigns.find((s) => s.moodboardLabel === state.stageStyle) || stageDesigns[0];
  const lighting = lightingStyles.find((l) => l.name === state.lightingAtmosphere) || lightingStyles[0];
  const stationery = stationeryStyles.find((st) => st.name === state.stationeryStyle) || stationeryStyles[0];

  const exactStageMatch = moodboardAssets.stages.find(
    (a) => a.stageStyle === state.stageStyle || a.themeIds?.includes(theme.id)
  );
  const exactVenueMatch = moodboardAssets.venues.find(
    (a) => a.venueName === state.venueAtmosphere
  );
  const exactFloralMatch = moodboardAssets.florals.find(
    (a) => a.floralName === state.floralStyle
  );

  return {
    theme,
    venue,
    floral,
    stage,
    lighting,
    stationery,
    assets: {
      themeImage: theme.image,
      themeAlt: theme.imageAlt,
      venueImage: exactVenueMatch ? exactVenueMatch.image : venue.image,
      venueAlt: exactVenueMatch ? exactVenueMatch.alt : venue.imageAlt,
      venueIsFallback: !exactVenueMatch,
      stageImage: exactStageMatch ? exactStageMatch.image : stage.image,
      stageAlt: exactStageMatch ? exactStageMatch.alt : stage.imageAlt,
      stageIsFallback: !exactStageMatch,
      floralImage: exactFloralMatch ? exactFloralMatch.image : floral.image,
      floralAlt: exactFloralMatch ? exactFloralMatch.alt : floral.imageAlt,
      stationeryImage: stationery.image,
      stationeryAlt: stationery.imageAlt,
    },
  };
}
