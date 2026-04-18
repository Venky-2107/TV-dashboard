import { describe, it, expect, vi, beforeEach } from "vitest";
import { ref } from "vue";
import { mount, flushPromises } from "@vue/test-utils";
import ShowDetails from "../../views/ShowDetailsView.vue";

// mock route
vi.mock("vue-router", () => ({
  useRoute: () => ({
    params: { id: "1" },
  }),
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

// mock composable
vi.mock("../../composables/useShowDetails", () => ({
  useShowDetails: vi.fn(),
}));

import { useShowDetails } from "../../composables/useShowDetails";

beforeEach(() => {
  vi.clearAllMocks();

  useShowDetails.mockReturnValue({
    show: ref({
      id: 1,
      name: "Breaking Bad",
      summary: "<p>A high school chemistry teacher...</p>",
      image: { medium: "test.jpg" },
      rating: { average: 9 },
      genres: ["Drama"],
    }),

    cast: ref([
      {
        person: {
          id: 1,
          name: "Bryan Cranston",
          image: { medium: "test.jpg" },
        },
      },
      {
        person: {
          id: 2,
          name: "Aaron Paul",
          image: { medium: "test.jpg" },
        },
      },
    ]),

    loading: ref(false), // 🔥 CRITICAL FIX
    error: ref(null),

    getShowDetails: vi.fn(),
  });
});

describe("ShowDetails", () => {
  it("renders show title", async () => {
    const wrapper = mount(ShowDetails);
    // 🔍 DEBUG HERE
    console.log("Mock used:", useShowDetails);
    await flushPromises();
    expect(wrapper.text()).toContain("Breaking Bad");
  });
});
