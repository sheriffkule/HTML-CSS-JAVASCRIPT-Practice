document.addEventListener('DOMContentLoaded', function () {
  // Character data with Alt codes (windows)
  const characters = [
    { char: '←', name: 'Left Arrow', code: '&larr;', altCode: 'Alt+27', category: 'arrows' },
    { char: '→', name: 'Right Arrow', code: '&rarr;', altCode: 'Alt+26', category: 'arrows' },
    { char: '↑', name: 'Up Arrow', code: '&uarr;', altCode: 'Alt+24', category: 'arrows' },
    { char: '↓', name: 'Down Arrow', code: '&darr;', altCode: 'Alt+25', category: 'arrows' },
    { char: '↔', name: 'Left-Right Arrow', code: '&harr;', altCode: 'Alt+29', category: 'arrows' },
    { char: '↕', name: 'Up-Down Arrow', code: '&#8597;', altCode: 'Alt+18', category: 'arrows' },
    { char: '↖', name: 'Upper-Left Arrow', code: '&#8598;', altCode: 'Alt+8598', category: 'arrows' },
    { char: '↗', name: 'Upper-Right Arrow', code: '&#8599;', altCode: 'Alt+8599', category: 'arrows' },
    { char: '↘', name: 'Lower-Right Arrow', code: '&#8600;', altCode: 'Alt+8600', category: 'arrows' },
    { char: '↙', name: 'Lower-Left Arrow', code: '&#8601;', altCode: 'Alt+8601', category: 'arrows' },
    { char: '⇐', name: 'Double Left Arrow', code: '&lArr;', altCode: 'Alt+8656', category: 'arrows' },
    { char: '⇒', name: 'Double Right Arrow', code: '&rArr;', altCode: 'Alt+8658', category: 'arrows' },
    { char: '⇑', name: 'Double Up Arrow', code: '&uArr;', altCode: 'Alt+8657', category: 'arrows' },
    { char: '⇓', name: 'Double Down Arrow', code: '&dArr;', altCode: 'Alt+8659', category: 'arrows' },
    { char: '⇔', name: 'Double Left-Right Arrow', code: '&hArr;', altCode: 'Alt+8660', category: 'arrows' },
    { char: '€', name: 'Euro', code: '&euro;', altCode: 'Alt+0128', category: 'currency' },
    { char: '£', name: 'Pound', code: '&pound;', altCode: 'Alt+0163', category: 'currency' },
    { char: '¥', name: 'Yen', code: '&yen;', altCode: 'Alt+0165', category: 'currency' },
    { char: '¢', name: 'Cent', code: '&cent;', altCode: 'Alt+0162', category: 'currency' },
    { char: '₹', name: 'Indian Rupee', code: '&#8377;', altCode: 'Alt+8377', category: 'currency' },
    { char: '₩', name: 'Won', code: '&#8361;', altCode: 'Alt+8361', category: 'currency' },
    { char: '₿', name: 'Bitcoin', code: '&#8383;', altCode: 'Alt+8383', category: 'currency' },
    { char: '₪', name: 'Shekel', code: '&#8362;', altCode: 'Alt+8362', category: 'currency' },
    { char: '₦', name: 'Naira', code: '&#8358;', altCode: 'Alt+8358', category: 'currency' },
    { char: '₫', name: 'Dong', code: '&#8363;', altCode: 'Alt+8363', category: 'currency' },
    { char: '∑', name: 'Summation', code: '&sum;', altCode: 'Alt+8721', category: 'math' },
    { char: '∞', name: 'Infinity', code: '&infin;', altCode: 'Alt+8734', category: 'math' },
    { char: '√', name: 'Square Root', code: '&radic;', altCode: 'Alt+8730', category: 'math' },
    { char: '≠', name: 'Not Equal', code: '&ne;', altCode: 'Alt+8800', category: 'math' },
    { char: '≈', name: 'Almost Equal', code: '&asymp;', altCode: 'Alt+8776', category: 'math' },
    { char: '≤', name: 'Less-Than or Equal', code: '&le;', altCode: 'Alt+8804', category: 'math' },
    { char: '≥', name: 'Greater-Than or Equal', code: '&ge;', altCode: 'Alt+8805', category: 'math' },
    { char: '±', name: 'Plus-Minus', code: '&plusmn;', altCode: 'Alt+0177', category: 'math' },
    { char: '×', name: 'Multiplication', code: '&times;', altCode: 'Alt+0215', category: 'math' },
    { char: '÷', name: 'Division', code: '&divide;', altCode: 'Alt+0247', category: 'math' },
    { char: '∂', name: 'Partial Derivative', code: '&part;', altCode: 'Alt+8706', category: 'math' },
    { char: '∫', name: 'Integral', code: '&int;', altCode: 'Alt+8747', category: 'math' },
    { char: '∏', name: 'Product', code: '&prod;', altCode: 'Alt+8719', category: 'math' },
    { char: '∅', name: 'Empty Set', code: '&empty;', altCode: 'Alt+8709', category: 'math' },
    { char: '∈', name: 'Element Of', code: '&isin;', altCode: 'Alt+8712', category: 'math' },
    { char: '∉', name: 'Not Element Of', code: '&notin;', altCode: 'Alt+8713', category: 'math' },
    { char: '∧', name: 'Logical And', code: '&and;', altCode: 'Alt+8743', category: 'math' },
    { char: '∨', name: 'Logical Or', code: '&or;', altCode: 'Alt+8744', category: 'math' },
    { char: '©', name: 'Copyright', code: '&copy;', altCode: 'Alt+0169', category: 'symbols' },
    { char: '®', name: 'Registered', code: '&reg;', altCode: 'Alt+0174', category: 'symbols' },
    { char: '™', name: 'Trademark', code: '&trade;', altCode: 'Alt+0153', category: 'symbols' },
    { char: '•', name: 'Bullet', code: '&bull;', altCode: 'Alt+0149', category: 'symbols' },
    { char: '§', name: 'Section', code: '&sect;', altCode: 'Alt+0167', category: 'symbols' },
    { char: '¶', name: 'Pilcrow', code: '&para;', altCode: 'Alt+0182', category: 'symbols' },
    { char: '†', name: 'Dagger', code: '&dagger;', altCode: 'Alt+0134', category: 'symbols' },
    { char: '‡', name: 'Double Dagger', code: '&Dagger;', altCode: 'Alt+0135', category: 'symbols' },
    { char: '°', name: 'Degree', code: '&deg;', altCode: 'Alt+0176', category: 'symbols' },
    { char: 'µ', name: 'Micro', code: '&micro;', altCode: 'Alt+0181', category: 'symbols' },
    { char: '¿', name: 'Inverted Question Mark', code: '&iquest;', altCode: 'Alt+0191', category: 'symbols' },
    { char: '¡', name: 'Inverted Exclamation', code: '&iexcl;', altCode: 'Alt+0161', category: 'symbols' },
    { char: '…', name: 'Ellipsis', code: '&hellip;', altCode: 'Alt+0133', category: 'punctuation' },
    { char: '«', name: 'Left Double Angle', code: '&laquo;', altCode: 'Alt+0171', category: 'punctuation' },
    { char: '»', name: 'Right Double Angle', code: '&raquo;', altCode: 'Alt+0187', category: 'punctuation' },
    { char: '‹', name: 'Left Single Angle', code: '&lsaquo;', altCode: 'Alt+8249', category: 'punctuation' },
    { char: '›', name: 'Right Single Angle', code: '&rsaquo;', altCode: 'Alt+8250', category: 'punctuation' },
    { char: '‘', name: 'Left Single Quote', code: '&lsquo;', altCode: 'Alt+0145', category: 'punctuation' },
    { char: '’', name: 'Right Single Quote', code: '&rsquo;', altCode: 'Alt+0146', category: 'punctuation' },
    { char: '“', name: 'Left Double Quote', code: '&ldquo;', altCode: 'Alt+0147', category: 'punctuation' },
    { char: '”', name: 'Right Double Quote', code: '&rdquo;', altCode: 'Alt+0148', category: 'punctuation' },
    { char: '–', name: 'En Dash', code: '&ndash;', altCode: 'Alt+0150', category: 'punctuation' },
    { char: '—', name: 'Em Dash', code: '&mdash;', altCode: 'Alt+0151', category: 'punctuation' },
    { char: '♠', name: 'Spade', code: '&spades;', altCode: 'Alt+9824', category: 'shapes' },
    { char: '♣', name: 'Club', code: '&clubs;', altCode: 'Alt+9827', category: 'shapes' },
    { char: '♥', name: 'Heart', code: '&hearts;', altCode: 'Alt+9829', category: 'shapes' },
    { char: '♦', name: 'Diamond', code: '&diams;', altCode: 'Alt+9830', category: 'shapes' },
    { char: '★', name: 'Black Star', code: '&starf;', altCode: 'Alt+9733', category: 'shapes' },
    { char: '☆', name: 'White Star', code: '&star;', altCode: 'Alt+9734', category: 'shapes' },
    { char: '■', name: 'Black Square', code: '&#9632;', altCode: 'Alt+9632', category: 'shapes' },
    { char: '□', name: 'White Square', code: '&#9633;', altCode: 'Alt+9633', category: 'shapes' },
    { char: '▲', name: 'Black Triangle Up', code: '&#9650;', altCode: 'Alt+9650', category: 'shapes' },
    { char: '▼', name: 'Black Triangle Down', code: '&#9660;', altCode: 'Alt+9660', category: 'shapes' },
    { char: '◆', name: 'Black Diamond', code: '&#9670;', altCode: 'Alt+9670', category: 'shapes' },
    { char: '○', name: 'White Circle', code: '&#9675;', altCode: 'Alt+9675', category: 'shapes' },
    { char: '●', name: 'Black Circle', code: '&#9679;', altCode: 'Alt+9679', category: 'shapes' },
    { char: '☺', name: 'Smiling Face', code: '&#9786;', altCode: 'Alt+1', category: 'emoji' },
    { char: '☻', name: 'Black Smiling Face', code: '&#9787;', altCode: 'Alt+2', category: 'emoji' },
    { char: '☀', name: 'Sun', code: '&#9728;', altCode: 'Alt+9728', category: 'emoji' },
    { char: '☁', name: 'Cloud', code: '&#9729;', altCode: 'Alt+9729', category: 'emoji' },
    { char: '☂', name: 'Umbrella', code: '&#9730;', altCode: 'Alt+9730', category: 'emoji' },
    { char: '☃', name: 'Snowman', code: '&#9731;', altCode: 'Alt+9731', category: 'emoji' },
    { char: '☎', name: 'Telephone', code: '&#9742;', altCode: 'Alt+9742', category: 'emoji' },
    { char: '✉', name: 'Envelope', code: '&#9993;', altCode: 'Alt+9993', category: 'emoji' },
    { char: '✈', name: 'Airplane', code: '&#9992;', altCode: 'Alt+9992', category: 'emoji' },
    { char: '⚽', name: 'Soccer Ball', code: '&#9917;', altCode: 'Alt+9917', category: 'emoji' },
    { char: '♪', name: 'Musical Note', code: '&#9834;', altCode: 'Alt+9834', category: 'emoji' },
    { char: '♫', name: 'Beamed Notes', code: '&#9835;', altCode: 'Alt+9835', category: 'emoji' },
    { char: 'α', name: 'Greek Alpha', code: '&alpha;', altCode: 'Alt+945', category: 'greek' },
    { char: 'β', name: 'Greek Beta', code: '&beta;', altCode: 'Alt+946', category: 'greek' },
    { char: 'γ', name: 'Greek Gamma', code: '&gamma;', altCode: 'Alt+947', category: 'greek' },
    { char: 'δ', name: 'Greek Delta', code: '&delta;', altCode: 'Alt+948', category: 'greek' },
    { char: 'ε', name: 'Greek Epsilon', code: '&epsilon;', altCode: 'Alt+949', category: 'greek' },
    { char: 'ζ', name: 'Greek Zeta', code: '&zeta;', altCode: 'Alt+950', category: 'greek' },
    { char: 'η', name: 'Greek Eta', code: '&eta;', altCode: 'Alt+951', category: 'greek' },
    { char: 'θ', name: 'Greek Theta', code: '&theta;', altCode: 'Alt+952', category: 'greek' },
    { char: 'λ', name: 'Greek Lambda', code: '&lambda;', altCode: 'Alt+955', category: 'greek' },
    { char: 'μ', name: 'Greek Mu', code: '&mu;', altCode: 'Alt+956', category: 'greek' },
    { char: 'π', name: 'Greek Pi', code: '&pi;', altCode: 'Alt+960', category: 'greek' },
    { char: 'σ', name: 'Greek Sigma', code: '&sigma;', altCode: 'Alt+963', category: 'greek' },
    { char: 'τ', name: 'Greek Tau', code: '&tau;', altCode: 'Alt+964', category: 'greek' },
    { char: 'φ', name: 'Greek Phi', code: '&phi;', altCode: 'Alt+966', category: 'greek' },
    { char: 'ω', name: 'Greek Omega', code: '&omega;', altCode: 'Alt+969', category: 'greek' },
    { char: 'Ω', name: 'Greek Capital Omega', code: '&Omega;', altCode: 'Alt+937', category: 'greek' },
    { char: 'Δ', name: 'Greek Capital Delta', code: '&Delta;', altCode: 'Alt+916', category: 'greek' },
    { char: 'Σ', name: 'Greek Capital Sigma', code: '&Sigma;', altCode: 'Alt+931', category: 'greek' },
    { char: 'Π', name: 'Greek Capital Pi', code: '&Pi;', altCode: 'Alt+928', category: 'greek' },
    { char: 'ñ', name: 'Small N with Tilde', code: '&ntilde;', altCode: 'Alt+0241', category: 'latin' },
    { char: 'Ñ', name: 'Capital N with Tilde', code: '&Ntilde;', altCode: 'Alt+0209', category: 'latin' },
    { char: 'é', name: 'Small E with Acute', code: '&eacute;', altCode: 'Alt+0233', category: 'latin' },
    { char: 'É', name: 'Capital E with Acute', code: '&Eacute;', altCode: 'Alt+0201', category: 'latin' },
    { char: 'ü', name: 'Small U with Diaeresis', code: '&uuml;', altCode: 'Alt+0252', category: 'latin' },
    { char: 'Ü', name: 'Capital U with Diaeresis', code: '&Uuml;', altCode: 'Alt+0220', category: 'latin' },
    { char: 'à', name: 'Small A with Grave', code: '&agrave;', altCode: 'Alt+0224', category: 'latin' },
    { char: 'â', name: 'Small A with Circumflex', code: '&acirc;', altCode: 'Alt+0226', category: 'latin' },
    { char: 'ä', name: 'Small A with Diaeresis', code: '&auml;', altCode: 'Alt+0228', category: 'latin' },
    { char: 'å', name: 'Small A with Ring', code: '&aring;', altCode: 'Alt+0229', category: 'latin' },
    { char: 'æ', name: 'Small AE', code: '&aelig;', altCode: 'Alt+0230', category: 'latin' },
    { char: 'ç', name: 'Small C with Cedilla', code: '&ccedil;', altCode: 'Alt+0231', category: 'latin' },
    { char: 'è', name: 'Small E with Grave', code: '&egrave;', altCode: 'Alt+0232', category: 'latin' },
    { char: 'ê', name: 'Small E with Circumflex', code: '&ecirc;', altCode: 'Alt+0234', category: 'latin' },
    { char: 'ï', name: 'Small I with Diaeresis', code: '&iuml;', altCode: 'Alt+0239', category: 'latin' },
    { char: 'ô', name: 'Small O with Circumflex', code: '&ocirc;', altCode: 'Alt+0244', category: 'latin' },
    { char: 'ö', name: 'Small O with Diaeresis', code: '&ouml;', altCode: 'Alt+0246', category: 'latin' },
    { char: 'ø', name: 'Small O with Stroke', code: '&oslash;', altCode: 'Alt+0248', category: 'latin' },
    { char: 'ß', name: 'Sharp S', code: '&szlig;', altCode: 'Alt+0223', category: 'latin' },
    { char: 'þ', name: 'Small Thorn', code: '&thorn;', altCode: 'Alt+0254', category: 'latin' },
    { char: 'á', name: 'Small A with Acute', code: '&aacute;', altCode: 'Alt+0225', category: 'latin' },
    { char: 'Á', name: 'Capital A with Acute', code: '&Aacute;', altCode: 'Alt+0193', category: 'latin' },
    { char: 'í', name: 'Small I with Acute', code: '&iacute;', altCode: 'Alt+0237', category: 'latin' },
    { char: 'Í', name: 'Capital I with Acute', code: '&Iacute;', altCode: 'Alt+0205', category: 'latin' },
    { char: 'ó', name: 'Small O with Acute', code: '&oacute;', altCode: 'Alt+0243', category: 'latin' },
    { char: 'Ó', name: 'Capital O with Acute', code: '&Oacute;', altCode: 'Alt+0211', category: 'latin' },
    { char: 'ú', name: 'Small U with Acute', code: '&uacute;', altCode: 'Alt+0250', category: 'latin' },
    { char: 'Ú', name: 'Capital U with Acute', code: '&Uacute;', altCode: 'Alt+0218', category: 'latin' },
    { char: 'ã', name: 'Small A with Tilde', code: '&atilde;', altCode: 'Alt+0227', category: 'latin' },
    { char: 'õ', name: 'Small O with Tilde', code: '&otilde;', altCode: 'Alt+0245', category: 'latin' },
    { char: '½', name: 'One Half', code: '&frac12;', altCode: 'Alt+0189', category: 'fractions' },
    { char: '¼', name: 'One Quarter', code: '&frac14;', altCode: 'Alt+0188', category: 'fractions' },
    { char: '¾', name: 'Three Quarters', code: '&frac34;', altCode: 'Alt+0190', category: 'fractions' },
    { char: '⅓', name: 'One Third', code: '&#8531;', altCode: 'Alt+8531', category: 'fractions' },
    { char: '⅔', name: 'Two Thirds', code: '&#8532;', altCode: 'Alt+8532', category: 'fractions' },
    { char: '⅛', name: 'One Eighth', code: '&#8539;', altCode: 'Alt+8539', category: 'fractions' },
    { char: '⅜', name: 'Three Eighths', code: '&#8540;', altCode: 'Alt+8540', category: 'fractions' },
    { char: '⅝', name: 'Five Eighths', code: '&#8541;', altCode: 'Alt+8541', category: 'fractions' },
    { char: '⅞', name: 'Seven Eighths', code: '&#8542;', altCode: 'Alt+8542', category: 'fractions' },
    { char: '¹', name: 'Superscript One', code: '&sup1;', altCode: 'Alt+0185', category: 'superscript' },
    { char: '²', name: 'Superscript Two', code: '&sup2;', altCode: 'Alt+0178', category: 'superscript' },
    { char: '³', name: 'Superscript Three', code: '&sup3;', altCode: 'Alt+0179', category: 'superscript' },
    { char: '⁴', name: 'Superscript Four', code: '&#8308;', altCode: 'Alt+8308', category: 'superscript' },
    { char: '⁵', name: 'Superscript Five', code: '&#8309;', altCode: 'Alt+8309', category: 'superscript' },
    { char: '⁶', name: 'Superscript Six', code: '&#8310;', altCode: 'Alt+8310', category: 'superscript' },
    { char: '⁷', name: 'Superscript Seven', code: '&#8311;', altCode: 'Alt+8311', category: 'superscript' },
    { char: '⁸', name: 'Superscript Eight', code: '&#8312;', altCode: 'Alt+8312', category: 'superscript' },
    { char: '⁹', name: 'Superscript Nine', code: '&#8313;', altCode: 'Alt+8313', category: 'superscript' },
    { char: '⁰', name: 'Superscript Zero', code: '&#8304;', altCode: 'Alt+8304', category: 'superscript' },
    { char: '♈', name: 'Aries', code: '&#9800;', altCode: 'Alt+9800', category: 'zodiac' },
    { char: '♉', name: 'Taurus', code: '&#9801;', altCode: 'Alt+9801', category: 'zodiac' },
    { char: '♊', name: 'Gemini', code: '&#9802;', altCode: 'Alt+9802', category: 'zodiac' },
    { char: '♋', name: 'Cancer', code: '&#9803;', altCode: 'Alt+9803', category: 'zodiac' },
    { char: '♌', name: 'Leo', code: '&#9804;', altCode: 'Alt+9804', category: 'zodiac' },
    { char: '♍', name: 'Virgo', code: '&#9805;', altCode: 'Alt+9805', category: 'zodiac' },
    { char: '♎', name: 'Libra', code: '&#9806;', altCode: 'Alt+9806', category: 'zodiac' },
    { char: '♏', name: 'Scorpius', code: '&#9807;', altCode: 'Alt+9807', category: 'zodiac' },
    { char: '♐', name: 'Sagittarius', code: '&#9808;', altCode: 'Alt+9808', category: 'zodiac' },
    { char: '♑', name: 'Capricorn', code: '&#9809;', altCode: 'Alt+9809', category: 'zodiac' },
    { char: '♒', name: 'Aquarius', code: '&#9810;', altCode: 'Alt+9810', category: 'zodiac' },
    { char: '♓', name: 'Pisces', code: '&#9811;', altCode: 'Alt+9811', category: 'zodiac' },
    { char: '♔', name: 'White Chess King', code: '&#9812;', altCode: 'Alt+9812', category: 'chess' },
    { char: '♕', name: 'White Chess Queen', code: '&#9813;', altCode: 'Alt+9813', category: 'chess' },
    { char: '♖', name: 'White Chess Rook', code: '&#9814;', altCode: 'Alt+9814', category: 'chess' },
    { char: '♗', name: 'White Chess Bishop', code: '&#9815;', altCode: 'Alt+9815', category: 'chess' },
    { char: '♘', name: 'White Chess Knight', code: '&#9816;', altCode: 'Alt+9816', category: 'chess' },
    { char: '♙', name: 'White Chess Pawn', code: '&#9817;', altCode: 'Alt+9817', category: 'chess' },
    { char: '♚', name: 'Black Chess King', code: '&#9818;', altCode: 'Alt+9818', category: 'chess' },
    { char: '♛', name: 'Black Chess Queen', code: '&#9819;', altCode: 'Alt+9819', category: 'chess' },
    { char: '♜', name: 'Black Chess Rook', code: '&#9820;', altCode: 'Alt+9820', category: 'chess' },
    { char: '♝', name: 'Black Chess Bishop', code: '&#9821;', altCode: 'Alt+9821', category: 'chess' },
    { char: '♞', name: 'Black Chess Knight', code: '&#9822;', altCode: 'Alt+9822', category: 'chess' },
    { char: '♟', name: 'Black Chess Pawn', code: '&#9823;', altCode: 'Alt+9823', category: 'chess' },
    { char: '✓', name: 'Check Mark', code: '&#10003;', altCode: 'Alt+10003', category: 'misc' },
    { char: '✗', name: 'Ballot X', code: '&#10007;', altCode: 'Alt+10007', category: 'misc' },
    { char: '✔', name: 'Heavy Check Mark', code: '&#10004;', altCode: 'Alt+10004', category: 'misc' },
    { char: '✘', name: 'Heavy Ballot X', code: '&#10008;', altCode: 'Alt+10008', category: 'misc' },
    { char: '⚠', name: 'Warning', code: '&#9888;', altCode: 'Alt+9888', category: 'misc' },
    { char: '⚡', name: 'Lightning', code: '&#9889;', altCode: 'Alt+9889', category: 'misc' },
    { char: '❤', name: 'Heavy Heart', code: '&#10084;', altCode: 'Alt+10084', category: 'misc' },
    { char: '✿', name: 'Flower', code: '&#10047;', altCode: 'Alt+10047', category: 'misc' },
    { char: '❀', name: 'White Flower', code: '&#10048;', altCode: 'Alt+10048', category: 'misc' },
    { char: '☯', name: 'Yin Yang', code: '&#9775;', altCode: 'Alt+9775', category: 'misc' },
    { char: '☮', name: 'Peace', code: '&#9774;', altCode: 'Alt+9774', category: 'misc' },
    { char: '✝', name: 'Cross', code: '&#10013;', altCode: 'Alt+10013', category: 'misc' },
    { char: '✡', name: 'Star of David', code: '&#10017;', altCode: 'Alt+10017', category: 'misc' },
    { char: '☪', name: 'Star and Crescent', code: '&#9770;', altCode: 'Alt+9770', category: 'misc' },
    // arrows extra
    { char: '↺', name: 'Anticlockwise Arrow', code: '&#8634;', altCode: 'Alt+8634', category: 'arrows' },
    { char: '↻', name: 'Clockwise Arrow', code: '&#8635;', altCode: 'Alt+8635', category: 'arrows' },
    { char: '⇄', name: 'Right Arrow Over Left', code: '&#8644;', altCode: 'Alt+8644', category: 'arrows' },
    { char: '⇅', name: 'Up Arrow Left Down Right', code: '&#8645;', altCode: 'Alt+8645', category: 'arrows' },
    { char: '⇆', name: 'Left Arrow Over Right', code: '&#8646;', altCode: 'Alt+8646', category: 'arrows' },
    { char: '↩', name: 'Left Arrow with Hook', code: '&#8617;', altCode: 'Alt+8617', category: 'arrows' },
    { char: '↪', name: 'Right Arrow with Hook', code: '&#8618;', altCode: 'Alt+8618', category: 'arrows' },
    { char: '⇋', name: 'Left Harpoon Over Right', code: '&#8651;', altCode: 'Alt+8651', category: 'arrows' },
    { char: '⇌', name: 'Right Harpoon Over Left', code: '&#8652;', altCode: 'Alt+8652', category: 'arrows' },
    // currency extra
    { char: '₡', name: 'Colon Sign', code: '&#8353;', altCode: 'Alt+8353', category: 'currency' },
    { char: '₣', name: 'French Franc', code: '&#8355;', altCode: 'Alt+8355', category: 'currency' },
    { char: '₤', name: 'Lira', code: '&#8356;', altCode: 'Alt+8356', category: 'currency' },
    { char: '₧', name: 'Peseta', code: '&#8359;', altCode: 'Alt+8359', category: 'currency' },
    { char: '₨', name: 'Rupee', code: '&#8360;', altCode: 'Alt+8360', category: 'currency' },
    { char: '₮', name: 'Tugrik', code: '&#8366;', altCode: 'Alt+8366', category: 'currency' },
    { char: '₲', name: 'Guarani', code: '&#8370;', altCode: 'Alt+8370', category: 'currency' },
    { char: '₵', name: 'Cedi', code: '&#8373;', altCode: 'Alt+8373', category: 'currency' },
    { char: '₸', name: 'Tenge', code: '&#8376;', altCode: 'Alt+8376', category: 'currency' },
    { char: '₺', name: 'Turkish Lira', code: '&#8378;', altCode: 'Alt+8378', category: 'currency' },
    { char: '₼', name: 'Manat', code: '&#8380;', altCode: 'Alt+8380', category: 'currency' },
    { char: '₽', name: 'Ruble', code: '&#8381;', altCode: 'Alt+8381', category: 'currency' },
    // math extra
    { char: '∀', name: 'For All', code: '&forall;', altCode: 'Alt+8704', category: 'math' },
    { char: '∃', name: 'There Exists', code: '&exist;', altCode: 'Alt+8707', category: 'math' },
    { char: '∄', name: 'There Does Not Exist', code: '&#8708;', altCode: 'Alt+8708', category: 'math' },
    { char: '∇', name: 'Nabla', code: '&nabla;', altCode: 'Alt+8711', category: 'math' },
    { char: '∩', name: 'Intersection', code: '&cap;', altCode: 'Alt+8745', category: 'math' },
    { char: '∪', name: 'Union', code: '&cup;', altCode: 'Alt+8746', category: 'math' },
    { char: '⊂', name: 'Subset Of', code: '&sub;', altCode: 'Alt+8834', category: 'math' },
    { char: '⊃', name: 'Superset Of', code: '&sup;', altCode: 'Alt+8835', category: 'math' },
    { char: '⊄', name: 'Not Subset Of', code: '&nsub;', altCode: 'Alt+8836', category: 'math' },
    { char: '⊆', name: 'Subset Of or Equal', code: '&sube;', altCode: 'Alt+8838', category: 'math' },
    { char: '⊇', name: 'Superset Of or Equal', code: '&supe;', altCode: 'Alt+8839', category: 'math' },
    { char: '⊕', name: 'Circled Plus', code: '&oplus;', altCode: 'Alt+8853', category: 'math' },
    { char: '⊗', name: 'Circled Times', code: '&otimes;', altCode: 'Alt+8855', category: 'math' },
    { char: '⊥', name: 'Perpendicular', code: '&perp;', altCode: 'Alt+8869', category: 'math' },
    { char: '∝', name: 'Proportional To', code: '&prop;', altCode: 'Alt+8733', category: 'math' },
    { char: '∼', name: 'Tilde Operator', code: '&sim;', altCode: 'Alt+8764', category: 'math' },
    { char: '≅', name: 'Approximately Equal', code: '&cong;', altCode: 'Alt+8773', category: 'math' },
    { char: '≡', name: 'Identical To', code: '&equiv;', altCode: 'Alt+8801', category: 'math' },
    // shapes extra
    { char: '▶', name: 'Black Right Triangle', code: '&#9654;', altCode: 'Alt+9654', category: 'shapes' },
    { char: '◀', name: 'Black Left Triangle', code: '&#9664;', altCode: 'Alt+9664', category: 'shapes' },
    { char: '▷', name: 'White Right Triangle', code: '&#9655;', altCode: 'Alt+9655', category: 'shapes' },
    { char: '◁', name: 'White Left Triangle', code: '&#9665;', altCode: 'Alt+9665', category: 'shapes' },
    { char: '◇', name: 'White Diamond', code: '&#9671;', altCode: 'Alt+9671', category: 'shapes' },
    { char: '▬', name: 'Black Rectangle', code: '&#9644;', altCode: 'Alt+9644', category: 'shapes' },
    { char: '▭', name: 'White Rectangle', code: '&#9645;', altCode: 'Alt+9645', category: 'shapes' },
    { char: '◉', name: 'Bullseye', code: '&#9673;', altCode: 'Alt+9673', category: 'shapes' },
    { char: '◎', name: 'Double Circle', code: '&#9678;', altCode: 'Alt+9678', category: 'shapes' },
    { char: '◐', name: 'Circle Left Half Black', code: '&#9680;', altCode: 'Alt+9680', category: 'shapes' },
    { char: '◑', name: 'Circle Right Half Black', code: '&#9681;', altCode: 'Alt+9681', category: 'shapes' },
    // emoji extra
    { char: '☄', name: 'Comet', code: '&#9732;', altCode: 'Alt+9732', category: 'emoji' },
    { char: '⛄', name: 'Snowman Without Snow', code: '&#9924;', altCode: 'Alt+9924', category: 'emoji' },
    { char: '⚑', name: 'Black Flag', code: '&#9873;', altCode: 'Alt+9873', category: 'emoji' },
    { char: '⚐', name: 'White Flag', code: '&#9872;', altCode: 'Alt+9872', category: 'emoji' },
    { char: '⚓', name: 'Anchor', code: '&#9875;', altCode: 'Alt+9875', category: 'emoji' },
    { char: '⚔', name: 'Crossed Swords', code: '&#9876;', altCode: 'Alt+9876', category: 'emoji' },
    { char: '⚙', name: 'Gear', code: '&#9881;', altCode: 'Alt+9881', category: 'emoji' },
    { char: '⚗', name: 'Alembic', code: '&#9879;', altCode: 'Alt+9879', category: 'emoji' },
    { char: '⚖', name: 'Scales', code: '&#9878;', altCode: 'Alt+9878', category: 'emoji' },
    { char: '♨', name: 'Hot Springs', code: '&#9832;', altCode: 'Alt+9832', category: 'emoji' },
    { char: '♻', name: 'Recycling', code: '&#9851;', altCode: 'Alt+9851', category: 'emoji' },
    { char: '⛺', name: 'Tent', code: '&#9978;', altCode: 'Alt+9978', category: 'emoji' },
    // greek extra
    { char: 'ι', name: 'Greek Iota', code: '&iota;', altCode: 'Alt+953', category: 'greek' },
    { char: 'κ', name: 'Greek Kappa', code: '&kappa;', altCode: 'Alt+954', category: 'greek' },
    { char: 'ν', name: 'Greek Nu', code: '&nu;', altCode: 'Alt+957', category: 'greek' },
    { char: 'ξ', name: 'Greek Xi', code: '&xi;', altCode: 'Alt+958', category: 'greek' },
    { char: 'ο', name: 'Greek Omicron', code: '&omicron;', altCode: 'Alt+959', category: 'greek' },
    { char: 'ρ', name: 'Greek Rho', code: '&rho;', altCode: 'Alt+961', category: 'greek' },
    { char: 'υ', name: 'Greek Upsilon', code: '&upsilon;', altCode: 'Alt+965', category: 'greek' },
    { char: 'χ', name: 'Greek Chi', code: '&chi;', altCode: 'Alt+967', category: 'greek' },
    { char: 'ψ', name: 'Greek Psi', code: '&psi;', altCode: 'Alt+968', category: 'greek' },
    { char: 'Α', name: 'Greek Capital Alpha', code: '&Alpha;', altCode: 'Alt+913', category: 'greek' },
    { char: 'Β', name: 'Greek Capital Beta', code: '&Beta;', altCode: 'Alt+914', category: 'greek' },
    { char: 'Γ', name: 'Greek Capital Gamma', code: '&Gamma;', altCode: 'Alt+915', category: 'greek' },
    { char: 'Θ', name: 'Greek Capital Theta', code: '&Theta;', altCode: 'Alt+920', category: 'greek' },
    { char: 'Λ', name: 'Greek Capital Lambda', code: '&Lambda;', altCode: 'Alt+923', category: 'greek' },
    { char: 'Ξ', name: 'Greek Capital Xi', code: '&Xi;', altCode: 'Alt+926', category: 'greek' },
    { char: 'Φ', name: 'Greek Capital Phi', code: '&Phi;', altCode: 'Alt+934', category: 'greek' },
    { char: 'Ψ', name: 'Greek Capital Psi', code: '&Psi;', altCode: 'Alt+936', category: 'greek' },
    // subscript
    { char: '₀', name: 'Subscript Zero', code: '&#8320;', altCode: 'Alt+8320', category: 'subscript' },
    { char: '₁', name: 'Subscript One', code: '&#8321;', altCode: 'Alt+8321', category: 'subscript' },
    { char: '₂', name: 'Subscript Two', code: '&#8322;', altCode: 'Alt+8322', category: 'subscript' },
    { char: '₃', name: 'Subscript Three', code: '&#8323;', altCode: 'Alt+8323', category: 'subscript' },
    { char: '₄', name: 'Subscript Four', code: '&#8324;', altCode: 'Alt+8324', category: 'subscript' },
    { char: '₅', name: 'Subscript Five', code: '&#8325;', altCode: 'Alt+8325', category: 'subscript' },
    { char: '₆', name: 'Subscript Six', code: '&#8326;', altCode: 'Alt+8326', category: 'subscript' },
    { char: '₇', name: 'Subscript Seven', code: '&#8327;', altCode: 'Alt+8327', category: 'subscript' },
    { char: '₈', name: 'Subscript Eight', code: '&#8328;', altCode: 'Alt+8328', category: 'subscript' },
    { char: '₉', name: 'Subscript Nine', code: '&#8329;', altCode: 'Alt+8329', category: 'subscript' },
    // box drawing
    { char: '─', name: 'Box Horizontal', code: '&#9472;', altCode: 'Alt+9472', category: 'box' },
    { char: '│', name: 'Box Vertical', code: '&#9474;', altCode: 'Alt+9474', category: 'box' },
    { char: '┌', name: 'Box Down Right', code: '&#9484;', altCode: 'Alt+9484', category: 'box' },
    { char: '┐', name: 'Box Down Left', code: '&#9488;', altCode: 'Alt+9488', category: 'box' },
    { char: '└', name: 'Box Up Right', code: '&#9492;', altCode: 'Alt+9492', category: 'box' },
    { char: '┘', name: 'Box Up Left', code: '&#9496;', altCode: 'Alt+9496', category: 'box' },
    { char: '├', name: 'Box Vertical Right', code: '&#9500;', altCode: 'Alt+9500', category: 'box' },
    { char: '┤', name: 'Box Vertical Left', code: '&#9508;', altCode: 'Alt+9508', category: 'box' },
    { char: '┬', name: 'Box Down Horizontal', code: '&#9516;', altCode: 'Alt+9516', category: 'box' },
    { char: '┴', name: 'Box Up Horizontal', code: '&#9524;', altCode: 'Alt+9524', category: 'box' },
    { char: '┼', name: 'Box Cross', code: '&#9532;', altCode: 'Alt+9532', category: 'box' },
    { char: '═', name: 'Box Double Horizontal', code: '&#9552;', altCode: 'Alt+9552', category: 'box' },
    { char: '║', name: 'Box Double Vertical', code: '&#9553;', altCode: 'Alt+9553', category: 'box' },
    { char: '╔', name: 'Box Double Down Right', code: '&#9556;', altCode: 'Alt+9556', category: 'box' },
    { char: '╗', name: 'Box Double Down Left', code: '&#9559;', altCode: 'Alt+9559', category: 'box' },
    { char: '╚', name: 'Box Double Up Right', code: '&#9562;', altCode: 'Alt+9562', category: 'box' },
    { char: '╝', name: 'Box Double Up Left', code: '&#9565;', altCode: 'Alt+9565', category: 'box' },
    { char: '╠', name: 'Box Double Vertical Right', code: '&#9568;', altCode: 'Alt+9568', category: 'box' },
    { char: '╣', name: 'Box Double Vertical Left', code: '&#9571;', altCode: 'Alt+9571', category: 'box' },
    { char: '╦', name: 'Box Double Down Horizontal', code: '&#9574;', altCode: 'Alt+9574', category: 'box' },
    { char: '╩', name: 'Box Double Up Horizontal', code: '&#9577;', altCode: 'Alt+9577', category: 'box' },
    { char: '╬', name: 'Box Double Cross', code: '&#9580;', altCode: 'Alt+9580', category: 'box' },
    // block elements
    { char: '█', name: 'Full Block', code: '&#9608;', altCode: 'Alt+9608', category: 'blocks' },
    { char: '▓', name: 'Dark Shade', code: '&#9619;', altCode: 'Alt+9619', category: 'blocks' },
    { char: '▒', name: 'Medium Shade', code: '&#9618;', altCode: 'Alt+9618', category: 'blocks' },
    { char: '░', name: 'Light Shade', code: '&#9617;', altCode: 'Alt+9617', category: 'blocks' },
    { char: '▀', name: 'Upper Half Block', code: '&#9600;', altCode: 'Alt+9600', category: 'blocks' },
    { char: '▄', name: 'Lower Half Block', code: '&#9604;', altCode: 'Alt+9604', category: 'blocks' },
    { char: '▌', name: 'Left Half Block', code: '&#9612;', altCode: 'Alt+9612', category: 'blocks' },
    { char: '▐', name: 'Right Half Block', code: '&#9616;', altCode: 'Alt+9616', category: 'blocks' },
    { char: '▖', name: 'Quadrant Lower Left', code: '&#9622;', altCode: 'Alt+9622', category: 'blocks' },
    { char: '▗', name: 'Quadrant Lower Right', code: '&#9623;', altCode: 'Alt+9623', category: 'blocks' },
    { char: '▘', name: 'Quadrant Upper Left', code: '&#9624;', altCode: 'Alt+9624', category: 'blocks' },
    { char: '▙', name: 'Quadrant Upper Left Lower', code: '&#9625;', altCode: 'Alt+9625', category: 'blocks' },
    // punctuation extra
    { char: '‐', name: 'Hyphen', code: '&#8208;', altCode: 'Alt+8208', category: 'punctuation' },
    { char: '‑', name: 'Non-Breaking Hyphen', code: '&#8209;', altCode: 'Alt+8209', category: 'punctuation' },
    { char: '‒', name: 'Figure Dash', code: '&#8210;', altCode: 'Alt+8210', category: 'punctuation' },
    { char: '―', name: 'Horizontal Bar', code: '&#8213;', altCode: 'Alt+8213', category: 'punctuation' },
    { char: '‾', name: 'Overline', code: '&#8254;', altCode: 'Alt+8254', category: 'punctuation' },
    { char: '‽', name: 'Interrobang', code: '&#8253;', altCode: 'Alt+8253', category: 'punctuation' },
    { char: '⁂', name: 'Asterism', code: '&#8258;', altCode: 'Alt+8258', category: 'punctuation' },
    { char: '※', name: 'Reference Mark', code: '&#8251;', altCode: 'Alt+8251', category: 'punctuation' },
    { char: '‼', name: 'Double Exclamation', code: '&#8252;', altCode: 'Alt+8252', category: 'punctuation' },
    { char: '⁇', name: 'Double Question Mark', code: '&#8263;', altCode: 'Alt+8263', category: 'punctuation' },
    { char: '⁈', name: 'Question Exclamation', code: '&#8264;', altCode: 'Alt+8264', category: 'punctuation' },
    { char: '⁉', name: 'Exclamation Question', code: '&#8265;', altCode: 'Alt+8265', category: 'punctuation' },
    // symbols extra
    { char: '¤', name: 'Currency Sign', code: '&curren;', altCode: 'Alt+0164', category: 'symbols' },
    { char: '¦', name: 'Broken Bar', code: '&brvbar;', altCode: 'Alt+0166', category: 'symbols' },
    { char: '¨', name: 'Diaeresis', code: '&uml;', altCode: 'Alt+0168', category: 'symbols' },
    { char: '¯', name: 'Macron', code: '&macr;', altCode: 'Alt+0175', category: 'symbols' },
    { char: '´', name: 'Acute Accent', code: '&acute;', altCode: 'Alt+0180', category: 'symbols' },
    { char: '¸', name: 'Cedilla', code: '&cedil;', altCode: 'Alt+0184', category: 'symbols' },
    { char: '¬', name: 'Not Sign', code: '&not;', altCode: 'Alt+0172', category: 'symbols' },
    { char: '¹', name: 'Superscript One', code: '&sup1;', altCode: 'Alt+0185', category: 'symbols' },
    { char: '×', name: 'Multiplication Sign', code: '&times;', altCode: 'Alt+0215', category: 'symbols' },
    { char: 'ƒ', name: 'Florin', code: '&fnof;', altCode: 'Alt+0131', category: 'symbols' },
    // music
    { char: '𝄞', name: 'Treble Clef', code: '&#119070;', altCode: 'Alt+119070', category: 'music' },
    { char: '𝄢', name: 'Bass Clef', code: '&#119074;', altCode: 'Alt+119074', category: 'music' },
    { char: '♩', name: 'Quarter Note', code: '&#9833;', altCode: 'Alt+9833', category: 'music' },
    { char: '♪', name: 'Eighth Note', code: '&#9834;', altCode: 'Alt+9834', category: 'music' },
    { char: '♫', name: 'Beamed Eighth Notes', code: '&#9835;', altCode: 'Alt+9835', category: 'music' },
    { char: '♬', name: 'Beamed Sixteenth Notes', code: '&#9836;', altCode: 'Alt+9836', category: 'music' },
    { char: '♭', name: 'Flat', code: '&#9837;', altCode: 'Alt+9837', category: 'music' },
    { char: '♮', name: 'Natural', code: '&#9838;', altCode: 'Alt+9838', category: 'music' },
    { char: '♯', name: 'Sharp', code: '&#9839;', altCode: 'Alt+9839', category: 'music' },
    // dice
    { char: '⚀', name: 'Die Face One', code: '&#9856;', altCode: 'Alt+9856', category: 'dice' },
    { char: '⚁', name: 'Die Face Two', code: '&#9857;', altCode: 'Alt+9857', category: 'dice' },
    { char: '⚂', name: 'Die Face Three', code: '&#9858;', altCode: 'Alt+9858', category: 'dice' },
    { char: '⚃', name: 'Die Face Four', code: '&#9859;', altCode: 'Alt+9859', category: 'dice' },
    { char: '⚄', name: 'Die Face Five', code: '&#9860;', altCode: 'Alt+9860', category: 'dice' },
    { char: '⚅', name: 'Die Face Six', code: '&#9861;', altCode: 'Alt+9861', category: 'dice' },
    // dominos
    { char: '🁣', name: 'Domino 0-0', code: '&#127075;', altCode: 'Alt+127075', category: 'dominos' },
    { char: '🁤', name: 'Domino 0-1', code: '&#127076;', altCode: 'Alt+127076', category: 'dominos' },
    { char: '🁫', name: 'Domino 0-6', code: '&#127083;', altCode: 'Alt+127083', category: 'dominos' },
    { char: '🁵', name: 'Domino 1-6', code: '&#127093;', altCode: 'Alt+127093', category: 'dominos' },
    { char: '🂱', name: 'Domino 6-6', code: '&#127153;', altCode: 'Alt+127153', category: 'dominos' },
    // playing cards
    { char: '🂡', name: 'Ace of Spades', code: '&#127137;', altCode: 'Alt+127137', category: 'cards' },
    { char: '🂱', name: 'Ace of Hearts', code: '&#127153;', altCode: 'Alt+127153', category: 'cards' },
    { char: '🃁', name: 'Ace of Diamonds', code: '&#127169;', altCode: 'Alt+127169', category: 'cards' },
    { char: '🃑', name: 'Ace of Clubs', code: '&#127185;', altCode: 'Alt+127185', category: 'cards' },
    { char: '🂮', name: 'King of Spades', code: '&#127150;', altCode: 'Alt+127150', category: 'cards' },
    { char: '🂾', name: 'King of Hearts', code: '&#127166;', altCode: 'Alt+127166', category: 'cards' },
    { char: '🃎', name: 'King of Diamonds', code: '&#127182;', altCode: 'Alt+127182', category: 'cards' },
    { char: '🃞', name: 'King of Clubs', code: '&#127198;', altCode: 'Alt+127198', category: 'cards' },
    { char: '🃟', name: 'Joker', code: '&#127199;', altCode: 'Alt+127199', category: 'cards' },
    // latin extra
    { char: 'Æ', name: 'Capital AE', code: '&AElig;', altCode: 'Alt+0198', category: 'latin' },
    { char: 'Ø', name: 'Capital O with Stroke', code: '&Oslash;', altCode: 'Alt+0216', category: 'latin' },
    { char: 'Å', name: 'Capital A with Ring', code: '&Aring;', altCode: 'Alt+0197', category: 'latin' },
    { char: 'Ç', name: 'Capital C with Cedilla', code: '&Ccedil;', altCode: 'Alt+0199', category: 'latin' },
    { char: 'Ð', name: 'Capital Eth', code: '&ETH;', altCode: 'Alt+0208', category: 'latin' },
    { char: 'ð', name: 'Small Eth', code: '&eth;', altCode: 'Alt+0240', category: 'latin' },
    { char: 'Þ', name: 'Capital Thorn', code: '&THORN;', altCode: 'Alt+0222', category: 'latin' },
    { char: 'Œ', name: 'Capital OE', code: '&OElig;', altCode: 'Alt+0140', category: 'latin' },
    { char: 'œ', name: 'Small OE', code: '&oelig;', altCode: 'Alt+0156', category: 'latin' },
    { char: 'Š', name: 'Capital S with Caron', code: '&Scaron;', altCode: 'Alt+0138', category: 'latin' },
    { char: 'š', name: 'Small S with Caron', code: '&scaron;', altCode: 'Alt+0154', category: 'latin' },
    { char: 'Ÿ', name: 'Capital Y with Diaeresis', code: '&Yuml;', altCode: 'Alt+0159', category: 'latin' },
    { char: 'ÿ', name: 'Small Y with Diaeresis', code: '&yuml;', altCode: 'Alt+0255', category: 'latin' },
    // fractions extra
    { char: '⅕', name: 'One Fifth', code: '&#8533;', altCode: 'Alt+8533', category: 'fractions' },
    { char: '⅖', name: 'Two Fifths', code: '&#8534;', altCode: 'Alt+8534', category: 'fractions' },
    { char: '⅗', name: 'Three Fifths', code: '&#8535;', altCode: 'Alt+8535', category: 'fractions' },
    { char: '⅘', name: 'Four Fifths', code: '&#8536;', altCode: 'Alt+8536', category: 'fractions' },
    { char: '⅙', name: 'One Sixth', code: '&#8537;', altCode: 'Alt+8537', category: 'fractions' },
    { char: '⅚', name: 'Five Sixths', code: '&#8538;', altCode: 'Alt+8538', category: 'fractions' },
    { char: '↉', name: 'Zero Thirds', code: '&#8585;', altCode: 'Alt+8585', category: 'fractions' },
    // misc extra
    { char: '✂', name: 'Scissors', code: '&#9986;', altCode: 'Alt+9986', category: 'misc' },
    { char: '✏', name: 'Pencil', code: '&#9999;', altCode: 'Alt+9999', category: 'misc' },
    { char: '✒', name: 'Black Nib', code: '&#10002;', altCode: 'Alt+10002', category: 'misc' },
    { char: '✦', name: 'Black Four Pointed Star', code: '&#10022;', altCode: 'Alt+10022', category: 'misc' },
    { char: '✧', name: 'White Four Pointed Star', code: '&#10023;', altCode: 'Alt+10023', category: 'misc' },
    { char: '✪', name: 'Circled White Star', code: '&#10026;', altCode: 'Alt+10026', category: 'misc' },
    { char: '✫', name: 'Open Centre Black Star', code: '&#10027;', altCode: 'Alt+10027', category: 'misc' },
    { char: '✬', name: 'Black Centre White Star', code: '&#10028;', altCode: 'Alt+10028', category: 'misc' },
    { char: '✭', name: 'Outlined Black Star', code: '&#10029;', altCode: 'Alt+10029', category: 'misc' },
    { char: '✮', name: 'Heavy Outlined Black Star', code: '&#10030;', altCode: 'Alt+10030', category: 'misc' },
    { char: '✯', name: 'Pinwheel Star', code: '&#10031;', altCode: 'Alt+10031', category: 'misc' },
    { char: '✰', name: 'Shadowed White Star', code: '&#10032;', altCode: 'Alt+10032', category: 'misc' },
    { char: '❂', name: 'Circled Open Centre Eight Pointed Star', code: '&#10050;', altCode: 'Alt+10050', category: 'misc' },
    { char: '❄', name: 'Snowflake', code: '&#10052;', altCode: 'Alt+10052', category: 'misc' },
    { char: '❅', name: 'Tight Trifoliate Snowflake', code: '&#10053;', altCode: 'Alt+10053', category: 'misc' },
    { char: '❆', name: 'Heavy Chevron Snowflake', code: '&#10054;', altCode: 'Alt+10054', category: 'misc' },
    { char: '❇', name: 'Sparkle', code: '&#10055;', altCode: 'Alt+10055', category: 'misc' },
    { char: '❈', name: 'Heavy Sparkle', code: '&#10056;', altCode: 'Alt+10056', category: 'misc' },
    { char: '❉', name: 'Balloon-Spoked Asterisk', code: '&#10057;', altCode: 'Alt+10057', category: 'misc' },
    { char: '❊', name: 'Eight Teardrop-Spoked Asterisk', code: '&#10058;', altCode: 'Alt+10058', category: 'misc' },
    // enclosed alphanumerics
    { char: '①', name: 'Circled One', code: '&#9312;', altCode: 'Alt+9312', category: 'enclosed' },
    { char: '②', name: 'Circled Two', code: '&#9313;', altCode: 'Alt+9313', category: 'enclosed' },
    { char: '③', name: 'Circled Three', code: '&#9314;', altCode: 'Alt+9314', category: 'enclosed' },
    { char: '④', name: 'Circled Four', code: '&#9315;', altCode: 'Alt+9315', category: 'enclosed' },
    { char: '⑤', name: 'Circled Five', code: '&#9316;', altCode: 'Alt+9316', category: 'enclosed' },
    { char: '⑥', name: 'Circled Six', code: '&#9317;', altCode: 'Alt+9317', category: 'enclosed' },
    { char: '⑦', name: 'Circled Seven', code: '&#9318;', altCode: 'Alt+9318', category: 'enclosed' },
    { char: '⑧', name: 'Circled Eight', code: '&#9319;', altCode: 'Alt+9319', category: 'enclosed' },
    { char: '⑨', name: 'Circled Nine', code: '&#9320;', altCode: 'Alt+9320', category: 'enclosed' },
    { char: '⑩', name: 'Circled Ten', code: '&#9321;', altCode: 'Alt+9321', category: 'enclosed' },
    { char: '⑪', name: 'Circled Eleven', code: '&#9322;', altCode: 'Alt+9322', category: 'enclosed' },
    { char: '⑫', name: 'Circled Twelve', code: '&#9323;', altCode: 'Alt+9323', category: 'enclosed' },
    { char: 'Ⓐ', name: 'Circled A', code: '&#9398;', altCode: 'Alt+9398', category: 'enclosed' },
    { char: 'Ⓑ', name: 'Circled B', code: '&#9399;', altCode: 'Alt+9399', category: 'enclosed' },
    { char: 'Ⓒ', name: 'Circled C', code: '&#9400;', altCode: 'Alt+9400', category: 'enclosed' },
    { char: 'Ⓓ', name: 'Circled D', code: '&#9401;', altCode: 'Alt+9401', category: 'enclosed' },
    { char: 'Ⓔ', name: 'Circled E', code: '&#9402;', altCode: 'Alt+9402', category: 'enclosed' },
    { char: 'Ⓕ', name: 'Circled F', code: '&#9403;', altCode: 'Alt+9403', category: 'enclosed' },
    { char: 'ⓐ', name: 'Circled a', code: '&#9424;', altCode: 'Alt+9424', category: 'enclosed' },
    { char: 'ⓑ', name: 'Circled b', code: '&#9425;', altCode: 'Alt+9425', category: 'enclosed' },
    { char: 'ⓒ', name: 'Circled c', code: '&#9426;', altCode: 'Alt+9426', category: 'enclosed' },
    { char: '⓪', name: 'Circled Zero', code: '&#9450;', altCode: 'Alt+9450', category: 'enclosed' },
    // roman numerals
    { char: 'Ⅰ', name: 'Roman One', code: '&#8544;', altCode: 'Alt+8544', category: 'roman' },
    { char: 'Ⅱ', name: 'Roman Two', code: '&#8545;', altCode: 'Alt+8545', category: 'roman' },
    { char: 'Ⅲ', name: 'Roman Three', code: '&#8546;', altCode: 'Alt+8546', category: 'roman' },
    { char: 'Ⅳ', name: 'Roman Four', code: '&#8547;', altCode: 'Alt+8547', category: 'roman' },
    { char: 'Ⅴ', name: 'Roman Five', code: '&#8548;', altCode: 'Alt+8548', category: 'roman' },
    { char: 'Ⅵ', name: 'Roman Six', code: '&#8549;', altCode: 'Alt+8549', category: 'roman' },
    { char: 'Ⅶ', name: 'Roman Seven', code: '&#8550;', altCode: 'Alt+8550', category: 'roman' },
    { char: 'Ⅷ', name: 'Roman Eight', code: '&#8551;', altCode: 'Alt+8551', category: 'roman' },
    { char: 'Ⅸ', name: 'Roman Nine', code: '&#8552;', altCode: 'Alt+8552', category: 'roman' },
    { char: 'Ⅹ', name: 'Roman Ten', code: '&#8553;', altCode: 'Alt+8553', category: 'roman' },
    { char: 'Ⅺ', name: 'Roman Eleven', code: '&#8554;', altCode: 'Alt+8554', category: 'roman' },
    { char: 'Ⅻ', name: 'Roman Twelve', code: '&#8555;', altCode: 'Alt+8555', category: 'roman' },
    { char: 'Ⅼ', name: 'Roman Fifty', code: '&#8556;', altCode: 'Alt+8556', category: 'roman' },
    { char: 'Ⅽ', name: 'Roman Hundred', code: '&#8557;', altCode: 'Alt+8557', category: 'roman' },
    { char: 'Ⅾ', name: 'Roman Five Hundred', code: '&#8558;', altCode: 'Alt+8558', category: 'roman' },
    { char: 'Ⅿ', name: 'Roman Thousand', code: '&#8559;', altCode: 'Alt+8559', category: 'roman' },
    { char: 'ⅰ', name: 'Small Roman One', code: '&#8560;', altCode: 'Alt+8560', category: 'roman' },
    { char: 'ⅱ', name: 'Small Roman Two', code: '&#8561;', altCode: 'Alt+8561', category: 'roman' },
    { char: 'ⅲ', name: 'Small Roman Three', code: '&#8562;', altCode: 'Alt+8562', category: 'roman' },
    { char: 'ⅳ', name: 'Small Roman Four', code: '&#8563;', altCode: 'Alt+8563', category: 'roman' },
    { char: 'ⅴ', name: 'Small Roman Five', code: '&#8564;', altCode: 'Alt+8564', category: 'roman' },
    { char: 'ⅵ', name: 'Small Roman Six', code: '&#8565;', altCode: 'Alt+8565', category: 'roman' },
    { char: 'ⅶ', name: 'Small Roman Seven', code: '&#8566;', altCode: 'Alt+8566', category: 'roman' },
    { char: 'ⅷ', name: 'Small Roman Eight', code: '&#8567;', altCode: 'Alt+8567', category: 'roman' },
    { char: 'ⅸ', name: 'Small Roman Nine', code: '&#8568;', altCode: 'Alt+8568', category: 'roman' },
    { char: 'ⅹ', name: 'Small Roman Ten', code: '&#8569;', altCode: 'Alt+8569', category: 'roman' },
    // letterlike symbols
    { char: '℃', name: 'Celsius', code: '&#8451;', altCode: 'Alt+8451', category: 'letterlike' },
    { char: '℉', name: 'Fahrenheit', code: '&#8457;', altCode: 'Alt+8457', category: 'letterlike' },
    { char: '№', name: 'Numero', code: '&#8470;', altCode: 'Alt+8470', category: 'letterlike' },
    { char: '℗', name: 'Sound Recording Copyright', code: '&#8471;', altCode: 'Alt+8471', category: 'letterlike' },
    { char: '℞', name: 'Prescription', code: '&#8478;', altCode: 'Alt+8478', category: 'letterlike' },
    { char: '℠', name: 'Service Mark', code: '&#8480;', altCode: 'Alt+8480', category: 'letterlike' },
    { char: '℡', name: 'Telephone Sign', code: '&#8481;', altCode: 'Alt+8481', category: 'letterlike' },
    { char: '™', name: 'Trade Mark', code: '&#8482;', altCode: 'Alt+8482', category: 'letterlike' },
    { char: 'Ω', name: 'Ohm', code: '&#8486;', altCode: 'Alt+8486', category: 'letterlike' },
    { char: 'K', name: 'Kelvin', code: '&#8490;', altCode: 'Alt+8490', category: 'letterlike' },
    { char: 'Å', name: 'Angstrom', code: '&#8491;', altCode: 'Alt+8491', category: 'letterlike' },
    { char: '℅', name: 'Care Of', code: '&#8453;', altCode: 'Alt+8453', category: 'letterlike' },
    { char: '℆', name: 'Cada Una', code: '&#8454;', altCode: 'Alt+8454', category: 'letterlike' },
    { char: 'ℓ', name: 'Script Small L', code: '&#8467;', altCode: 'Alt+8467', category: 'letterlike' },
    { char: 'ℚ', name: 'Double-Struck Q', code: '&#8474;', altCode: 'Alt+8474', category: 'letterlike' },
    { char: 'ℝ', name: 'Double-Struck R', code: '&#8477;', altCode: 'Alt+8477', category: 'letterlike' },
    { char: 'ℤ', name: 'Double-Struck Z', code: '&#8484;', altCode: 'Alt+8484', category: 'letterlike' },
    { char: 'ℕ', name: 'Double-Struck N', code: '&#8469;', altCode: 'Alt+8469', category: 'letterlike' },
    // technical
    { char: '⌀', name: 'Diameter', code: '&#8960;', altCode: 'Alt+8960', category: 'technical' },
    { char: '⌂', name: 'House', code: '&#8962;', altCode: 'Alt+8962', category: 'technical' },
    { char: '⌃', name: 'Up Arrowhead', code: '&#8963;', altCode: 'Alt+8963', category: 'technical' },
    { char: '⌄', name: 'Down Arrowhead', code: '&#8964;', altCode: 'Alt+8964', category: 'technical' },
    { char: '⌅', name: 'Projective', code: '&#8965;', altCode: 'Alt+8965', category: 'technical' },
    { char: '⌐', name: 'Reversed Not Sign', code: '&#8976;', altCode: 'Alt+8976', category: 'technical' },
    { char: '⌘', name: 'Command Key', code: '&#8984;', altCode: 'Alt+8984', category: 'technical' },
    { char: '⌙', name: 'Turned Not Sign', code: '&#8985;', altCode: 'Alt+8985', category: 'technical' },
    { char: '⌚', name: 'Watch', code: '&#8986;', altCode: 'Alt+8986', category: 'technical' },
    { char: '⌛', name: 'Hourglass', code: '&#8987;', altCode: 'Alt+8987', category: 'technical' },
    { char: '⌨', name: 'Keyboard', code: '&#8999;', altCode: 'Alt+8999', category: 'technical' },
    { char: '⌫', name: 'Erase To The Left', code: '&#9003;', altCode: 'Alt+9003', category: 'technical' },
    { char: '⏎', name: 'Return Symbol', code: '&#9166;', altCode: 'Alt+9166', category: 'technical' },
    { char: '⏏', name: 'Eject Symbol', code: '&#9167;', altCode: 'Alt+9167', category: 'technical' },
    { char: '⏩', name: 'Fast Forward', code: '&#9193;', altCode: 'Alt+9193', category: 'technical' },
    { char: '⏪', name: 'Rewind', code: '&#9194;', altCode: 'Alt+9194', category: 'technical' },
    { char: '⏫', name: 'Fast Up', code: '&#9195;', altCode: 'Alt+9195', category: 'technical' },
    { char: '⏬', name: 'Fast Down', code: '&#9196;', altCode: 'Alt+9196', category: 'technical' },
    { char: '⏰', name: 'Alarm Clock', code: '&#9200;', altCode: 'Alt+9200', category: 'technical' },
    { char: '⏳', name: 'Hourglass Flowing', code: '&#9203;', altCode: 'Alt+9203', category: 'technical' },
    // dingbats
    { char: '✁', name: 'Upper Blade Scissors', code: '&#9985;', altCode: 'Alt+9985', category: 'dingbats' },
    { char: '✂', name: 'Black Scissors', code: '&#9986;', altCode: 'Alt+9986', category: 'dingbats' },
    { char: '✃', name: 'Lower Blade Scissors', code: '&#9987;', altCode: 'Alt+9987', category: 'dingbats' },
    { char: '✄', name: 'White Scissors', code: '&#9988;', altCode: 'Alt+9988', category: 'dingbats' },
    { char: '✆', name: 'Telephone Location', code: '&#9990;', altCode: 'Alt+9990', category: 'dingbats' },
    { char: '✇', name: 'Tape Drive', code: '&#9991;', altCode: 'Alt+9991', category: 'dingbats' },
    { char: '✌', name: 'Victory Hand', code: '&#9996;', altCode: 'Alt+9996', category: 'dingbats' },
    { char: '✍', name: 'Writing Hand', code: '&#9997;', altCode: 'Alt+9997', category: 'dingbats' },
    { char: '✎', name: 'Lower Right Pencil', code: '&#9998;', altCode: 'Alt+9998', category: 'dingbats' },
    { char: '✏', name: 'Pencil', code: '&#9999;', altCode: 'Alt+9999', category: 'dingbats' },
    { char: '✐', name: 'Upper Right Pencil', code: '&#10000;', altCode: 'Alt+10000', category: 'dingbats' },
    { char: '✑', name: 'White Nib', code: '&#10001;', altCode: 'Alt+10001', category: 'dingbats' },
    { char: '✒', name: 'Black Nib', code: '&#10002;', altCode: 'Alt+10002', category: 'dingbats' },
    { char: '✕', name: 'Multiplication X', code: '&#10005;', altCode: 'Alt+10005', category: 'dingbats' },
    { char: '✖', name: 'Heavy Multiplication X', code: '&#10006;', altCode: 'Alt+10006', category: 'dingbats' },
    { char: '✙', name: 'Outlined Greek Cross', code: '&#10009;', altCode: 'Alt+10009', category: 'dingbats' },
    { char: '✚', name: 'Heavy Greek Cross', code: '&#10010;', altCode: 'Alt+10010', category: 'dingbats' },
    { char: '✛', name: 'Open Centre Cross', code: '&#10011;', altCode: 'Alt+10011', category: 'dingbats' },
    { char: '✜', name: 'Heavy Open Centre Cross', code: '&#10012;', altCode: 'Alt+10012', category: 'dingbats' },
  ];

  // DOM Elements
  const themeToggle = document.getElementById('themeToggle');
  const charactersContainer = document.getElementById('charactersContainer');
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categorySelect');
  const toast = document.getElementById('toast');

  // State
  let currentCategory = 'all';
  let toastTimeout;

  // Initialize the app
  function init() {
    populateCategoryCounts();
    renderCharacters();
    setupEventListeners();
  }

    // Populate character counts in category dropdown
  function populateCategoryCounts() {
    const counts = characters.reduce((acc, c) => {
      acc[c.category] = (acc[c.category] || 0) + 1;
      return acc;
    }, {});
    counts['all'] = characters.length;

    categorySelect.querySelectorAll('option').forEach((opt) => {
      const count = counts[opt.value];
      if (count !== undefined) {
        opt.textContent = `${opt.textContent.replace(/ \(\d+\)$/, '')} (${count})`;
      }
    });
  }

  // Set up event listeners
  function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', debounce(handleSearch, 300));

    // Category filtering
    categorySelect.addEventListener('change', () => {
      currentCategory = categorySelect.value;
      renderCharacters();
    });
  }

  // Handle search input
  function handleSearch() {
    renderCharacters();
  }

  // Render characters based on current state
  function renderCharacters() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    // Filter characters based on search and category
    const filteredCharacters = characters.filter((char) => {
      const matchesSearch =
        char.char.toLowerCase().includes(searchTerm) ||
        char.name.toLowerCase().includes(searchTerm) ||
        char.code.toLowerCase().includes(searchTerm) ||
        char.altCode.toLowerCase().includes(searchTerm);
      const matchesCategory = currentCategory === 'all' || char.category === currentCategory;

      return matchesSearch && matchesCategory;
    });

    // Char container
    charactersContainer.innerHTML = '';

    // Show empty state if no characters found
    if (filteredCharacters.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = 'empty-state';
      emptyState.innerHTML = `
        <i class="fas fa-meh"></i>
        <h3>No characters found</h3>
        <p>Try a different search or category.</p>
      `;
      charactersContainer.appendChild(emptyState);
      return;
    }

    // Render characters
    filteredCharacters.forEach((char) => {
      const card = document.createElement('div');
      card.className = 'character-card';
      card.innerHTML = `
        <div class="character-char">${char.char}</div>
        <div class="character-name">${char.name}</div>
        <div class="character-code"><code>${char.code.replace(/&/g, '&amp;')}</code></div>
        <div class="character-altCode">${char.altCode}</div>
        <button class="copy-btn" data-char="${char.char}"><i class="fas fa-copy"></i> Copy</button>
      `;

      charactersContainer.appendChild(card);
    });

    // Add click event to copy buttons
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyToClipboard(btn.dataset.char);
      });
    });

    // Add a click event to cards for copying
    document.querySelectorAll('.character-card').forEach((card) => {
      card.addEventListener('click', () => {
        const char = card.querySelector('.character-char').textContent;
        copyToClipboard(char);
      });
    });
  }

  // Copy character to clipboard
  function copyToClipboard(char) {
    if (!navigator.clipboard?.writeText) {
      showToast('Clipboard access is unavailable in this browser.');
      return;
    }

    navigator.clipboard
      .writeText(char)
      .then(() => {
        showToast(`Copied "${char}" to clipboard.`);
      })
      .catch((error) => {
        console.error('Failed to copy: ', error);
        showToast('Failed to copy character!');
      });
  }

  // Show toast message
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Debounce function for search
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    const iconClass = isDark ? 'fa-sun' : 'fa-moon';

    document.body.classList.toggle('dark-mode', isDark);
    themeToggle.innerHTML = `<i class="fas ${iconClass}" aria-hidden="true"></i>`;
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'dark' : 'light'} mode`);
    themeToggle.setAttribute('aria-pressed', String(isDark));
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    localStorage.setItem('themeToggleIcon', iconClass);
  }

  // Restore theme and matching icon
  const savedTheme = localStorage.getItem('theme');
  const savedIcon = localStorage.getItem('themeToggleIcon');
  const initialTheme =
    savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : savedIcon === 'fa-sun' ? 'dark' : 'light';
  applyTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    applyTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark');
  });

  // Update year in footer
  function updateYear() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('year');

    if (!yearElement) {
      console.error('Year element not found');
      return;
    }
    yearElement.setAttribute('datetime', currentYear.toString());
    yearElement.textContent = currentYear.toString();
  }
  updateYear();

  // Start the app
  init();
});
