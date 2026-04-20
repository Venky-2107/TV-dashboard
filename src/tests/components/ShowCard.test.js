import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import ShowCard from "../../components/ShowCard.vue";
import { nextTick } from "vue";

// mock router
const mockPush = vi.fn();

vi.mock("vue-router", () => ({
  useRoute: () => ({
    params: {},
  }),
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe("ShowCard", () => {
  it("navigates to show details on click", async () => {
    const show = { id: 1, name: "Breaking Bad" };

    const wrapper = mount(ShowCard, {
      props: { show },
    });

    await wrapper.find(".card").trigger("click");
    await nextTick();
    expect(mockPush).toHaveBeenCalledWith({
      name: "ShowDetails",
      params: { id: 1 },
    });
  });
});
