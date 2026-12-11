// Address coordinates cross-checked against the organisation's public map listings.
// https://urbanplaces.su/ru_volgogradskaya-oblast/volzhskij-gorodskoj-okrug-volzhskij/card-70000001034636711-mnogofunktsionalnoe-predpriiatie-zhilishchnogo-khoziaistva
// https://urbanplaces.su/ru_volgogradskaya-oblast/volzhskij-gorodskoj-okrug-volzhskij/card-70000001068981191-mnogofunktsionalnoe-predpriiatie-zhilishchnogo-khoziaistva
export const companyLocations = {
  office: { title: "Офис компании", address: "ул. Оломоуцкая, 21", latitude: 48.765432, longitude: 44.805549 },
  reception: { title: "Приём населения", address: "ул. Нариманова, 4", latitude: 48.778849, longitude: 44.798995 },
} as const;

export function yandexLocationLinks(location: { latitude: number; longitude: number }) {
  const point = `${location.longitude},${location.latitude}`;
  return {
    embed: `https://yandex.ru/map-widget/v1/?ll=${encodeURIComponent(point)}&z=17&pt=${encodeURIComponent(point + ",pm2rdm")}`,
    map: `https://yandex.ru/maps/?ll=${encodeURIComponent(point)}&z=17&pt=${encodeURIComponent(point + ",pm2rdm")}`,
    route: `https://yandex.ru/maps/?mode=routes&rtext=~${location.latitude},${location.longitude}&rtt=auto`,
  };
}