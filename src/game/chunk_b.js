function b(f) {
    const e = {};
    if (f.integrity) {
        e.integrity = f.integrity;
    }
    if (f.referrerPolicy) {
        e.referrerPolicy = f.referrerPolicy;
    }
    if (f.crossOrigin === "use-credentials") {
        e.credentials = "include";
    } else if (f.crossOrigin === "anonymous") {
        e.credentials = "omit";
    } else {
        e.credentials = "same-origin";
    }
    return e;
}
export function T(f) {
    if (f.ep) {
        return;
    }
    f.ep = true;
    const e = b(f);
    fetch(f.href, e);
}
