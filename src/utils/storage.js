const SAVED_KEY = "skillaid_saved";
const COMPLETED_KEY = "skillaid_completed";

export function getSavedResources() {
  return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
}

export function saveResource(id) {
  const saved = getSavedResources();

  if (!saved.includes(id)) {
    saved.push(id);
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  }

  return saved;
}

export function removeSavedResource(id) {
  const saved = getSavedResources().filter(function (item) {
    return item !== id;
  });

  localStorage.setItem(SAVED_KEY, JSON.stringify(saved));

  return saved;
}

export function getCompletedResources() {
  return JSON.parse(localStorage.getItem(COMPLETED_KEY)) || [];
}

export function completeResource(id) {
  const completed = getCompletedResources();

  if (!completed.includes(id)) {
    completed.push(id);
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(completed));
  }

  return completed;
}

export function uncompleteResource(id) {
  const completed = getCompletedResources().filter(function (item) {
    return item !== id;
  });

  localStorage.setItem(COMPLETED_KEY, JSON.stringify(completed));

  return completed;
}