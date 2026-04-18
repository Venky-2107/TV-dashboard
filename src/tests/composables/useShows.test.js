import { useShows } from "../../composables/useShows";
import { describe, it, expect } from "vitest";

// MOCK the service
vi.mock("../../services/tvmaze", () => ({
  fetchShowsPerPage: vi.fn(),
}));

// import AFTER mock
import { fetchShowsPerPage } from "../../services/tvmaze";

describe("useShows", () => {
  it("should initialize with default values", () => {
    const { shows, loading, error, page } = useShows();

    expect(shows.value).toEqual([]);
    expect(loading.value).toBe(false);
    expect(error.value).toBe(null);
    expect(page.value).toBe(0);
  });

  //fetch shows with mock data
  it("should fetch shows and update state", async () => {
    // fake API response
    const mockData = [{ id: 1, name: "Test Show" }];

    fetchShowsPerPage.mockResolvedValue(mockData);

    const { shows, loading, getShows } = useShows();

    await getShows();

    expect(fetchShowsPerPage).toHaveBeenCalled();
    expect(shows.value).toEqual(mockData);
    expect(loading.value).toBe(false);
  });

  //check error
  it("should handle API error correctly", async () => {
    fetchShowsPerPage.mockRejectedValue(new Error("API Error"));

    const { shows, loading, error, getShows } = useShows();

    await getShows();

    expect(fetchShowsPerPage).toHaveBeenCalled();
    expect(shows.value).toEqual([]); // no data
    expect(error.value).not.toBe(null);
    expect(error.value).toContain("Failed to load shows. Please try again.");
    expect(loading.value).toBe(false);
  });
});
