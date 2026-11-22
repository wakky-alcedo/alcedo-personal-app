package com.alcedo.personal.ui.memos

/** Pure rules for memo input (unit-tested without Compose). */
object MemoInputRules {
    /** A memo needs a comment, unless it was shared with a link (the link alone is worth keeping). */
    fun canSave(body: String, sourceUrl: String?): Boolean = body.isNotBlank() || sourceUrl != null
}
