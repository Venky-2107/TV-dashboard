import { describe, it, expect, vi, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import SearchBar from "../../components/SearchBar.vue";

const mockPush = vi.fn();
let mockSearch;
vi.useFakeTimers();

vi.mock("vue-router", () => ({
  useRoute: () => ({
    query: {},
  }),
  useRouter: () => ({
    push: mockPush, // mock navigation
  }),
}));

vi.mock("../../composables/useSearch", () => ({
  useSearch: vi.fn(),
}));

import { useSearch } from "../../composables/useSearch";
import { nextTick } from "vue";

beforeEach(() => {
  vi.clearAllMocks();

  mockSearch = vi.fn();

  useSearch.mockReturnValue({
    searchResults: { value: [] },
    loading: { value: false },
    error: { value: null },
    search: mockSearch,
  });
});

describe("Search", () => {
  it("renders input field", () => {
    const wrapper = mount(SearchBar);

    const input = wrapper.find("input");
    expect(input.exists()).toBe(true);
  });

  it("updates route when user types", async () => {
    const wrapper = mount(SearchBar);

    const input = wrapper.find("input");

    await input.setValue("breaking bad");

    // ⏩ fast-forward debounce
    vi.advanceTimersByTime(400);

    expect(mockPush).toHaveBeenCalledWith({
      name: "Search",
      query: { q: "breaking bad" },
    });
  });

  it("navigates to home when input is empty", async () => {
    const wrapper = mount(SearchBar);

    const input = wrapper.find("input");

    await input.setValue("");

    vi.advanceTimersByTime(400);

    expect(mockPush).toHaveBeenCalledWith({
      name: "Home",
    });
  });
});
