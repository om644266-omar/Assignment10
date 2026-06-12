const longestCommonPrefix = function(strs) {
    // لو المصفوفة فاضية
    if (strs.length === 0) return "";

    // أول كلمة كبداية للـ prefix
    let prefix = strs[0];

    // نمشي على باقي الكلمات
    for (let i = 1; i < strs.length; i++) {

        // لو الكلمة الحالية مش بتبدأ بالـ prefix
        while (strs[i].indexOf(prefix) !== 0) {

            // نقص حرف من آخر الـ prefix
            prefix = prefix.slice(0, prefix.length - 1);

            // لو وصلنا لفاضي → مفيش common prefix
            if (prefix === "") {
                return "";
            }
        }
    }

    return prefix;
};
console.log(longestCommonPrefix(["flower","flow","flight"]));