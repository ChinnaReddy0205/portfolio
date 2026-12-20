"""Flask application for the portfolio of Lagisetti Chinna Reddy.

Run locally with::

    python app.py

The site is then available at http://127.0.0.1:5000.
"""
from __future__ import annotations

import os

from flask import Flask, redirect, render_template, url_for

app = Flask(__name__)

# Make sure template and static lookups never depend on the current working
# directory: ``python app.py`` works from any folder.
app.template_folder = os.path.join(os.path.dirname(os.path.abspath(__file__)), "templates")
app.static_folder = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")


# ---------------------------------------------------------------------------
# Pages
# ---------------------------------------------------------------------------
@app.get("/")
def index():
    """Home page: single-page portfolio."""
    return render_template("index.html")


@app.get("/resume")
def resume():
    """Printable, one-page resume."""
    return render_template("resume.html")


# Friendly redirects for the original static file names, so old bookmarks and
# shared links keep working after the move to Flask.
@app.get("/index.html")
def legacy_index():
    return redirect(url_for("index"), code=301)


@app.get("/resume.html")
def legacy_resume():
    return redirect(url_for("resume"), code=301)


# ---------------------------------------------------------------------------
# Error handling
# ---------------------------------------------------------------------------
@app.errorhandler(404)
def page_not_found(error):
    return (
        render_template(
            "error.html",
            code=404,
            title="Page not found",
            message="The page you are looking for doesn&rsquo;t exist or may have been moved.",
        ),
        404,
    )


@app.errorhandler(405)
def method_not_allowed(error):
    return (
        render_template(
            "error.html",
            code=405,
            title="Method not allowed",
            message="That action isn&rsquo;t supported on this page. Please use the links below.",
        ),
        405,
    )


@app.errorhandler(500)
def internal_server_error(error):
    app.logger.exception("Unhandled server error: %s", error)
    return (
        render_template(
            "error.html",
            code=500,
            title="Something went wrong",
            message="An unexpected error occurred on our side. Please try again in a moment.",
        ),
        500,
    )


# ---------------------------------------------------------------------------
# Response headers
# ---------------------------------------------------------------------------
@app.after_request
def add_default_headers(response):
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    return response


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    debug = os.environ.get("FLASK_DEBUG", "0").strip().lower() in {"1", "true", "yes", "on"}
    app.run(host="127.0.0.1", port=port, debug=debug)
