import { useShowDetails } from "../../composables/useShowDetails";
import { describe, it, expect } from "vitest";

vi.mock("../../services/tvmaze", () => ({
  fetchShowById: vi.fn(),
  fetchShowCast: vi.fn(),
}));

import { fetchShowById, fetchShowCast } from "../../services/tvmaze";

describe("useShowDetails", () => {
  //checking initial state
  it("should initialize with default values", () => {
    const { show, cast, loading, error } = useShowDetails();

    expect(show.value).toBe(null);
    expect(cast.value).toEqual([]);
    expect(loading.value).toBe(false);
    expect(error.value).toBe(null);
  });

  //success scenario
  it("should fetch show details and cast successfully", async () => {
    const mockShow = { id: 1, name: "Breaking Bad" };
    const mockCast = [{ person: { name: "Bryan Cranston" } }];

    fetchShowById.mockResolvedValue(mockShow);
    fetchShowCast.mockResolvedValue(mockCast);

    const { show, cast, loading, getShowDetails } = useShowDetails();

    await getShowDetails(1);

    expect(fetchShowById).toHaveBeenCalledWith(1);
    expect(fetchShowCast).toHaveBeenCalledWith(1);

    expect(show.value).toEqual(mockShow);
    expect(cast.value).toEqual(mockCast);
    expect(loading.value).toBe(false);
  });

  //error scenario
  it("should handle error correctly", async () => {
    fetchShowById.mockRejectedValue(new Error("API Error"));

    const { show, cast, loading, error, getShowDetails } = useShowDetails();

    await getShowDetails(1);

    expect(fetchShowById).toHaveBeenCalled();
    expect(show.value).toBe(null);
    expect(cast.value).toEqual([]);
    expect(error.value).toBeTruthy();
    expect(loading.value).toBe(false);
  });
});
