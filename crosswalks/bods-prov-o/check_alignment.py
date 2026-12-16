"""Check bods-prov-o-alignment.ttl and worked-example.trig against BODS and PROV-O.

Run from anywhere:

    pip install rdflib
    python3 check_alignment.py

It checks that

  * both files parse;
  * every subject of the alignment in a BODS namespace is declared in the BODS
    v0.4 RDF vocabulary (OpenCheck's oc: terms are counted and not checked: their
    namespace document is not published);
  * every prov: term either file uses is defined by PROV-O;
  * in the worked example, no entity has two generations inside the bundle
    (PROV-CONSTRAINTS allows one per entity and activity, and requires
    generations by different activities to be simultaneous), every entity an
    activity used is described in the bundle, and nothing derives from itself.

Needs network access to raw.githubusercontent.com and www.w3.org. A vocabulary
that cannot be fetched is reported as a warning, not a pass.
"""

from __future__ import annotations

import sys
import urllib.request
from pathlib import Path

import rdflib
from rdflib.namespace import RDF, SKOS

HERE = Path(__file__).resolve().parent
ALIGNMENT = HERE / "bods-prov-o-alignment.ttl"
EXAMPLE = HERE / "worked-example.trig"
BODS_TTL = (
    "https://raw.githubusercontent.com/openownership/bodsld/main/"
    "docs/terms/bods-vocabulary-0.4.0.ttl"
)
PROV_O_TTL = "https://www.w3.org/ns/prov-o"
BODS_TERMS = "https://vocab.openownership.org/terms#"
BODS_CODES = "https://vocab.openownership.org/codelists#"
# The published 0.4.0 Turtle declares its codelist values in this namespace.
BODS_CODES_AS_PUBLISHED = "https://standard.openownership.org/codelists#"
OPENCHECK = "https://opencheck.world/ns#"
PROV = rdflib.Namespace("http://www.w3.org/ns/prov#")
MATCHES = (SKOS.closeMatch, SKOS.broadMatch, SKOS.narrowMatch, SKOS.relatedMatch, SKOS.exactMatch)


def fetch(url: str) -> rdflib.Graph | None:
    req = urllib.request.Request(url, headers={"Accept": "text/turtle"})
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        return rdflib.Graph().parse(data=data, format="turtle")
    except Exception as exc:  # noqa: BLE001 - report and carry on
        print(f"  warning: could not read {url}: {type(exc).__name__}")
        return None


def prov_terms(triples) -> set[rdflib.URIRef]:
    return {
        node
        for triple in triples
        for node in triple[:3]
        if isinstance(node, rdflib.URIRef) and str(node).startswith(str(PROV))
    }


def main() -> int:
    alignment = rdflib.Graph().parse(ALIGNMENT)
    example = rdflib.Dataset()
    example.parse(EXAMPLE, format="trig")

    pairs = [(s, p, o) for p in MATCHES for s, o in alignment.subject_objects(p)]
    not_mapped = set(alignment.subjects(SKOS.editorialNote, None)) - {s for s, _, _ in pairs}
    subjects = {s for s, _, _ in pairs} | not_mapped
    own = sorted(s for s in subjects if str(s).startswith(OPENCHECK))
    print(
        f"{len(pairs)} mappings and {len(not_mapped)} deliberate non-mappings in {ALIGNMENT.name} "
        f"({len(own)} subjects are OpenCheck's own terms, not checked)"
    )

    errors = warnings = 0

    bods = fetch(BODS_TTL)
    if bods is None:
        warnings += 1
    else:
        for s in sorted(subjects - set(own)):
            iri = str(s)
            if iri.startswith(BODS_CODES):
                iri = BODS_CODES_AS_PUBLISHED + iri[len(BODS_CODES):]
            if not iri.startswith((BODS_TERMS, BODS_CODES_AS_PUBLISHED)):
                print(f"  error: subject {s} is neither a BODS nor an OpenCheck term")
                errors += 1
            elif not any(True for _ in bods.triples((rdflib.URIRef(iri), RDF.type, None))):
                print(f"  error: {s} is not declared in the BODS vocabulary")
                errors += 1

    for _, _, o in pairs:
        if not str(o).startswith(str(PROV)):
            print(f"  error: object {o} is not a PROV term")
            errors += 1

    prov_o = fetch(PROV_O_TTL)
    if prov_o is None:
        warnings += 1
    else:
        defined = {s for s in prov_o.subjects(RDF.type, None) if isinstance(s, rdflib.URIRef)}
        for name, triples in ((ALIGNMENT.name, alignment), (EXAMPLE.name, example.quads())):
            for term in sorted(prov_terms(triples)):
                if term not in defined:
                    print(f"  error: {name} uses {term}, which PROV-O does not define")
                    errors += 1

    bundles = [g for g in example.graphs() if (None, PROV.wasGeneratedBy, None) in g]
    if len(bundles) != 1:
        print(f"  error: expected one bundle in {EXAMPLE.name}, found {len(bundles)}")
        errors += 1
    for bundle in bundles:
        entities = set(bundle.subjects(RDF.type, PROV.Entity))
        activities = set(bundle.subjects(RDF.type, PROV.Activity))
        agents = set(bundle.subjects(RDF.type, PROV.Agent))
        print(
            f"{len(bundle)} triples in the bundle of {EXAMPLE.name}: {len(entities)} entities, "
            f"{len(activities)} activities, {len(agents)} agents"
        )
        for entity in sorted(entities):
            generations = list(bundle.objects(entity, PROV.wasGeneratedBy))
            if len(generations) > 1:
                print(f"  error: {entity} has {len(generations)} generations in one bundle")
                errors += 1
        for activity, used in bundle.subject_objects(PROV.used):
            if used not in entities:
                print(f"  error: {activity} used {used}, which the bundle does not describe")
                errors += 1
        for s, o in bundle.subject_objects(PROV.wasDerivedFrom):
            if s == o:
                print(f"  error: {s} derives from itself")
                errors += 1

    print(f"{errors} error(s), {warnings} warning(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
