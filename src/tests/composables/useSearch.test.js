import { useSearch } from "../../composables/useSearch";
import { describe, it, expect, beforeEach } from "vitest";

// MOCK the service
vi.mock("../../services/tvmaze", () => ({
  searchShows: vi.fn(),
}));

import { searchShows } from "../../services/tvmaze";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("useSearch", () => {
  it("Should initialize with default values", () => {
    const { searchResults, loading, error } = useSearch();

    expect(searchResults.value).toEqual([]);
    expect(loading.value).toBe(false);
    expect(error.value).toBe(null);
  });

  //fetch shows with mock data
  it("should fetch shows and update state", async () => {
    // fake API response
    const mockApiResponse = [
      {
        show: { id: 1, name: "Breaking Bad" },
      },
      {
        show: { id: 2, name: "Friends" },
      },
    ];

    searchShows.mockResolvedValue(mockApiResponse);

    const { searchResults, loading, error, search } = useSearch();

    await search("test");

    expect(searchShows).toHaveBeenCalledWith("test");
    expect(searchResults.value).toEqual([
      { id: 1, name: "Breaking Bad" },
      { id: 2, name: "Friends" },
    ]);
    expect(loading.value).toBe(false);
  });

  //Error test
  it("should handle search error correctly", async () => {
    searchShows.mockRejectedValue(new Error("API Error"));

    const { searchResults, loading, error, search } = useSearch();

    await search("test");

    expect(searchShows).toHaveBeenCalled();
    expect(searchResults.value).toEqual([]);
    expect(error.value).toBe("Search failed. Please try again.");
    expect(loading.value).toBe(false);
  });

  //empty query should do nothing
  it("should not call API if query is empty", async () => {
    const { search } = useSearch();

    await search("");

    expect(searchShows).not.toHaveBeenCalled();
  });
});
