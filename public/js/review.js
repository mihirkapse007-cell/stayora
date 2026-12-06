
const reviewForm = document.querySelector("#reviewForm");

if (reviewForm) {

    const comment = document.querySelector("#comment");
    const commentError = document.querySelector("#commentError");

    const rating = document.querySelector("#rating");
    const ratingValue = document.querySelector("#ratingValue");

    // Update rating
    rating.addEventListener("input", () => {
        ratingValue.textContent = rating.value;
    });

    // Comment validation
    function validateComment() {
        const value = comment.value.trim();

        if (value === "") {
            commentError.textContent = "Comment cannot be empty.";
            comment.classList.add("is-invalid");
            comment.classList.remove("is-valid");
            return false;
        }

        if (value.length < 5) {
            commentError.textContent = "Write at least 5 characters.";
            comment.classList.add("is-invalid");
            comment.classList.remove("is-valid");
            return false;
        }

        commentError.textContent = "";
        comment.classList.remove("is-invalid");
        comment.classList.add("is-valid");

        return true;
    }

    // Validate while typing
    comment.addEventListener("input", validateComment);

    // Form submission
    reviewForm.addEventListener("submit", (event) => {

        const isCommentValid = validateComment();

        if (!isCommentValid) {
            event.preventDefault();
            comment.focus();
        }

    });
}
