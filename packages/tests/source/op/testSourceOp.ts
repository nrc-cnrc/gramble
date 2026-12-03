import { VERBOSE_DEBUG } from "../../../interpreter/src/utils/logging.js";

import {
    testSource, SourceTest, 
    Error, TestFailed, Warning 
} from "../testSourceUtil.js";

const DIR = "op";

function testSrc(params: Partial<SourceTest>): void {
    testSource({dir: DIR, ...params});
}

describe(`Source ${DIR}`, function() {

    testSrc({
		desc: '1a. or: operation with table: op present',
        results: [
            {text: "umfoo", gloss: "[1SG]run"},
            {text: "ummoo", gloss: "[1SG]jump"},
            {text: "foobar", gloss: "run[2SG]"},
            {text: "moobar", gloss: "jump[2SG]"}
        ]
    });

    testSrc({
		desc: '1b. or: operation without table: op present',
        results: [
            {text: "umfoo", gloss: "[1SG]run"},
            {text: "ummoo", gloss: "[1SG]jump"},
            {text: "foobar", gloss: "run[2SG]"},
            {text: "moobar", gloss: "jump[2SG]"}
        ]
    });

    testSrc({
		desc: '2a. Grammar with embeds and a relevant join',
        results: [
            {text: "foobar", gloss: "run[1SG]", subj: "1SG"},
            {text: "moobar", gloss: "jump[1SG]", subj: "1SG"},
        ]
    });

    testSrc({
		desc: '2b. Table op within a join',
        results: [
            {text: "foobar", gloss: "run[1SG]", subj: "1SG"},
            {text: "moobar", gloss: "jump[1SG]", subj: "1SG"},
        ]
    });
    
    testSrc({
		desc: '2c. Grammar with embeds and a relevant join, under assignment',
        results: [
            {text: "foobar", gloss: "run[1SG]", subj: "1SG"},
            {text: "moobar", gloss: "jump[1SG]", subj: "1SG"},
        ]
    });

    testSrc({
		desc: '2d. Grammar with embeds and a relevant join, under assignment 2',
        results: [
            {text: "foobar", gloss: "run[1SG]", subj: "1SG"},
            {text: "moobar", gloss: "jump[1SG]", subj: "1SG"},
        ]
    });

    testSrc({
		desc: '3. Grammar with embeds and an irrelevant join',
        results: [
            {text: "foobar", gloss: "run[1SG]", lang: "foobese"},
            {text: "moobar", gloss: "jump[1SG]", lang: "foobese"},
            {text: "foobaz", gloss: "run[2SG]", lang: "foobese"},
            {text: "moobaz", gloss: "jump[2SG]", lang: "foobese"}
        ]
    });

    testSrc({
		desc: '4a. Nested joins',
        results: [
            {text: "foo", gloss: "sleep", statClass: "S", 
                class: "stative", transClass: "I", transitivity: "intransitive" },
            {text: "moo", gloss: "jump", statClass: "A", 
                class: "active", transClass: "I", transitivity: "intransitive" },
            {text: "goo", gloss: "love", statClass: "S", 
                class: "stative", transClass: "T", transitivity: "transitive" },
            {text: "zoo", gloss: "chase", statClass: "A", 
                class: "active", transClass: "T", transitivity: "transitive" },
        ],
    });

    testSrc({
		desc: '4b. Nested joins, with an or: in between',
        results: [
            {text: "foo", gloss: "sleep", statClass: "S", 
                class: "stative", transClass: "I", transitivity: "intransitive" },
            {text: "moo", gloss: "jump", statClass: "A", 
                class: "active", transClass: "I", transitivity: "intransitive" },
            {text: "goo", gloss: "love", statClass: "S", 
                class: "stative", transClass: "T", transitivity: "transitive" },
            {text: "zoo", gloss: "chase", statClass: "A", 
                class: "active", transClass: "T", transitivity: "transitive" },
            {text: "boo", gloss: "rain", statClass: "S", class: "stative" }
        ],
    });

    testSrc({
		desc: '5. A join with a table, which itself has a join',
        results: [
            {text: "foo", gloss: "sleep", transClass: "I",
                transitivity: "intransitive", class: "T" },
            {text: "moo", gloss: "jump", transClass: "I",
                transitivity: "intransitive", class: "T" },
        ],
    });

    testSrc({
		desc: '6a. Multiple table operators below each other for an assignment',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Warning(3, 1, "Ignoring unassigned content"),
            Warning(6, 1, "Ignoring unassigned content"),
        ],
        // verbose: VERBOSE_DEBUG,
    });

    testSrc({
		desc: '6b. Multiple table operators with test operator between for an assignment',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Warning(6, 1, "Ignoring unassigned content"),
            Warning(9, 1, "Ignoring unassigned content"),
        ],
    });

    testSrc({
		desc: '6c. Multiple table & multiple test operators for an assignment',
        results: [
            {text:"foo", gloss:"run"},
            {text:"moo", gloss:"jump"},
        ],
        errors: [
            Warning(10, 1, "Ignoring unassigned content"),
            TestFailed(14, 2, "Failed unit test - no matching outputs"),
            Warning(16, 1, "Ignoring unassigned content"),
            TestFailed(20, 2, "Failed unit test - no matching outputs"),
        ],
    });

    testSrc({
		desc: '6d. Two table operators with an or op between for an assignment',
        results: [
            {text:"foo", gloss:"run"},
            {text:"moo", gloss:"jump"},
            {text:"hoo", gloss:"hide"},
        ],
        errors: [
            Warning(7, 1, "Ignoring unassigned content"),
        ],
    });

    testSrc({
		desc: '6e. Two table operators with an or op after for an assignment',
        results: [
            {text:"foo", gloss:"run"},
            {text:"moo", gloss:"jump"},
            {text:"hoo", gloss:"hide"},
        ],
        errors: [
            Warning(4, 1, "Ignoring unassigned content"),
        ],
    });

    testSrc({
		desc: '6f. Two table operators with multiple test ops and an or op ' +
                'between for an assignment',
        results: [
            {text:"foo", gloss:"run"},
            {text:"moo", gloss:"jump"},
            {text:"hoo", gloss:"hide"},
        ],
        errors: [
            Warning(17, 1, "Ignoring unassigned content"),
            TestFailed(21, 2, "Failed unit test - no matching outputs"),
        ],
    });

    testSrc({
		desc: '6g. Two table operators with multiple test ops and an or op ' +
                'after for an assignment',
        results: [
            {text:"foo", gloss:"run"},
            {text:"moo", gloss:"jump"},
            {text:"hoo", gloss:"hide"},
        ],
        errors: [
            Warning(10, 1, "Ignoring unassigned content"),
            TestFailed(14, 2, "Failed unit test - no matching outputs"),
            TestFailed(20, 2, "Failed unit test - no matching outputs"),
        ],
    });

    testSrc({
		desc: '7a. Header below table operator for an assignment',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Warning(3, 1, "Ignoring unassigned content"),
        ],
    });

    testSrc({
		desc: '7b. Header below multiple table operators for an assignment',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Warning(3, 1, "Ignoring unassigned content"),
            Warning(6, 1, "Ignoring unassigned content"),
        ],
    });

    testSrc({
		desc: '7c. Header between multiple table operators for an assignment',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Warning(3, 1, "Ignoring unassigned content"),
        ],
    });

    testSrc({
		desc: '8. Header below table op and test op for an assignment',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Warning(6, 1, "Ignoring unassigned content"),
        ],
    });

    testSrc({
		desc: '9. Header below assignment with headers shifted right',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Warning(3, 1, "Ignoring unassigned content"),
            Warning(3, 1, "'text' in an unexpected column"),
        ],
        // verbose: VERBOSE_DEBUG,
    });

    testSrc({
		desc: '10. Assignment below assignment with headers shifted right',
        results: [
            {text:"foo", gloss:"run"},
        ],
        errors: [
            Error(3, 1, "Wayward assignment: 'word2'"),
        ],
        // verbose: VERBOSE_DEBUG,
    });

});
