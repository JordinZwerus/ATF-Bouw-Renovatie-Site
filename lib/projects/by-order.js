export function byOrder(projectA, projectB) {
  return (projectA.order ?? 99) - (projectB.order ?? 99);
}
