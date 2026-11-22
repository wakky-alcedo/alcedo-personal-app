package com.alcedo.personal.ui.memos

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class MemoInputRulesTest {
    @Test
    fun `a shared link can be saved without a comment`() {
        assertTrue(MemoInputRules.canSave("", "https://example.com"))
        assertTrue(MemoInputRules.canSave("  \n", "https://example.com"))
    }

    @Test
    fun `a memo without a link needs a comment`() {
        assertFalse(MemoInputRules.canSave("", null))
        assertFalse(MemoInputRules.canSave("   ", null))
        assertTrue(MemoInputRules.canSave("note", null))
    }
}
