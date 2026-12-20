from fastapi.testclient import TestClient
from main import app, decorate, matches, prepare
c = TestClient(app)
def test_health(): assert c.get("/health").json()["ok"]
def test_categories():
    d = c.get("/api/categories").json()["categories"]
    assert len(d) == 10 and sum(len(x["subcategories"]) for x in d) == 98
    assert "Handwritten Notes" in d[0]["subcategories"]
def test_mcq(): assert len(c.get("/api/mcq").json()["questions"]) == 5
def test_auth_required(): assert c.get("/api/content?class=10").status_code == 401
def test_decorate_pdf():
    r = decorate({"subject":"NCERT Book","title":"Ch 01:","type":"book",
                  "url":"https://ncert.nic.in/textbook/pdf/jemh101.pdf"})
    assert (r["subject_display"], r["chapter"], r["title"]) == ("Mathematics",1,"Chapter 1")
def test_match_and_dedupe():
    rows=[{"subject":"NCERT Book","title":"Ch 01:","type":"book","url":"https://ncert.nic.in/textbook/pdf/jemh101.pdf"}]*2
    assert len(prepare(rows)) == 1
    assert matches(rows[0], "NCERT Books & Solutions", "NCERT New Books (2020-21)")

def test_qa_v072():
    # exemplar must not be swallowed by generic books/solution filters
    ex={"subject":"Mathematics","title":"Exemplar","type":"book","url":"https://example.com/exemplar.pdf"}
    assert matches(ex, "NCERT Books & Solutions", "NCERT Exemplar Books")
    assert matches(ex, "NCERT Books & Solutions", "NCERT Exemplar Solution")
    hw={"subject":"Science","title":"Handwritten Notes","type":"handwritten","url":"https://example.com/hw.pdf"}
    assert matches(hw, "NCERT Books & Solutions", "Handwritten Notes")
    # duplicate URL with different title dedupes to one
    dup=[dict(ex), dict(ex, title="Copy")]
    assert len(prepare(dup)) == 1
    assert c.get("/health").json()["version"] == "0.8.1"


def test_progress_fees_v080():
    from main import FEE_PLACEHOLDERS, FeeIn, _fee_row
    assert [(f["student_name"], f["month"]) for f in FEE_PLACEHOLDERS] == [
        ("Adil", "November"), ("Samar", "November"), ("Asif", "October")]
    assert FEE_PLACEHOLDERS[2]["note"] == "via Adil"
    row = _fee_row(FeeIn(student_name=" Adil ", month="November",
                         student_email="ADIL@Gmail.com", amount=None))
    assert row["student_name"] == "Adil" and row["student_email"] == "adil@gmail.com"
    assert row["amount"] is None  # amount editable later, never invented
    assert c.get("/api/progress?class=10").status_code == 401
    assert c.get("/api/fees").status_code == 401
    assert c.put("/api/progress", json={"class": 10, "subject": "Maths",
                 "chapter": "Chapter 1", "done": True}).status_code == 401
