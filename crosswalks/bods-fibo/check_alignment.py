"""Check bods-fibo-alignment.ttl against the vocabularies it maps between.

Every subject must be a term declared in the BODS v0.4 RDF vocabulary, and every
object must be declared (as a class or property) in the FIBO or OMG Commons module
its IRI names. Run from anywhere:

    pip install rdflib
    python3 check_alignment.py

Needs network access to raw.githubusercontent.com, spec.edmcouncil.org and
www.omg.org. A module that cannot be fetched is reported as a warning, not a pass.
"""

from __future__ import annotations

import sys
import urllib.request
from pathlib import Path

import rdflib
from rdflib.namespace import OWL, RDF, SKOS

HERE = Path(__file__).resolve().parent
ALIGNMENT = HERE / "bods-fibo-alignment.ttl"
BODS_TTL = (
    "https://raw.githubusercontent.com/openownership/bodsld/main/"
    "docs/terms/bods-vocabulary-0.4.0.ttl"
)
BODS_TERMS = "https://vocab.openownership.org/terms#"
BODS_CODES = "https://vocab.openownership.org/codelists#"
# The published 0.4.0 Turtle declares its codelist values in this namespace.
BODS_CODES_AS_PUBLISHED = "https://standard.openownership.org/codelists#"
FIBO = "https://spec.edmcouncil.org/fibo/ontology/"
COMMONS = "https://www.omg.org/spec/Commons/"
MATCHES = (SKOS.closeMatch, SKOS.broadMatch, SKOS.narrowMatch, SKOS.relatedMatch, SKOS.exactMatch)
DECLARED = (OWL.Class, OWL.ObjectProperty, OWL.DatatypeProperty, RDF.Property)


def fetch(url: str, fmt: str) -> rdflib.Graph | None:
    req = urllib.request.Request(url, headers={"Accept": "application/rdf+xml, text/turtle"})
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        g = rdflib.Graph()
        g.parse(data=data, format=fmt)
        return g
    except Exception as exc:  # noqa: BLE001 - report and carry on
        print(f"  warning: could not read {url}: {type(exc).__name__}")
        return None


def module_url(iri: str) -> tuple[str, str]:
    """The machine-readable file for the module that declares ``iri``."""
    module = iri.rsplit("/", 1)[0]
    if module.startswith(FIBO):
        return FIBO + "master/latest/" + module[len(FIBO):] + ".rdf", "xml"
    return module + ".rdf", "xml"


def declared(g: rdflib.Graph, iri: rdflib.URIRef) -> bool:
    return any((iri, RDF.type, t) in g for t in DECLARED)


def main() -> int:
    alignment = rdflib.Graph().parse(ALIGNMENT)
    pairs = [(s, p, o) for p in MATCHES for s, o in alignment.subject_objects(p)]
    print(f"{len(pairs)} mappings in {ALIGNMENT.name}")

    errors = warnings = 0
    bods = fetch(BODS_TTL, "turtle")
    if bods is None:
        warnings += 1
    else:
        for s in sorted({s for s, _, _ in pairs}):
            iri = str(s)
            if iri.startswith(BODS_CODES):
                iri = BODS_CODES_AS_PUBLISHED + iri[len(BODS_CODES):]
            if not iri.startswith((BODS_TERMS, BODS_CODES_AS_PUBLISHED)):
                print(f"  error: subject {s} is not a BODS term")
                errors += 1
            elif not any(True for _ in bods.triples((rdflib.URIRef(iri), RDF.type, None))):
                print(f"  error: {s} is not declared in the BODS vocabulary")
                errors += 1

    modules: dict[str, rdflib.Graph | None] = {}
    for o in sorted({o for _, _, o in pairs}):
        if not str(o).startswith((FIBO, COMMONS)):
            print(f"  error: object {o} is not a FIBO or Commons term")
            errors += 1
            continue
        url, fmt = module_url(str(o))
        if url not in modules:
            modules[url] = fetch(url, fmt)
        g = modules[url]
        if g is None:
            warnings += 1
        elif not declared(g, o):
            print(f"  error: {o} is not declared in {url}")
            errors += 1

    print(f"{errors} error(s), {warnings} warning(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
