import { request } from "./apiClient";

export function fetchShowsPerPage(page = 0) {
  return request(`/shows?page=${page}`);
}

export function searchShows(query) {
  return request(`/search/shows?q=${query}`);
}

export function fetchShowById(id) {
  return request(`/shows/${id}`);
}

export function fetchShowCast(id) {
  return request(`/shows/${id}/cast`);
}
