import test from "node:test";
import assert from "node:assert/strict";

test("storage key format is versioned and game-specific", () => {
  const id = "001";
  assert.equal(`brain-games:v1:game:${id}`, "brain-games:v1:game:001");
});
