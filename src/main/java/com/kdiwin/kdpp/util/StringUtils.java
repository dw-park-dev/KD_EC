package com.kdiwin.kdpp.util;

import java.text.DecimalFormat;
import java.text.NumberFormat;
import java.util.Random;
import java.util.regex.Matcher;
import java.util.regex.Pattern;


public class StringUtils {
	private static char[] charArr;

	static {
		charArr = new char[]{'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r',
				's', 't', 'u', 'v', 'w', 'x', 'y', 'z'};
	}
	
	public static boolean isEmpty(Object str) { // true: empty or null | false : not null and not empty
		return str == null || ((String)str).trim().isEmpty();
	}
	
	public static String nullToString(Object str) {
		return str == null ? "" : ((String)str);
	}

	public static String nullToString(Object str, String str1) {
		return str == null ? str1 : ((String)str);
	}	
	
	public static String emptyToString(Object str, String str1) {
		return isEmpty(str) ? str1 : ((String)str);
	}

    public static boolean isNotBlank(final CharSequence cs) {
        return !isBlank(cs);
    }
    
    public static boolean isBlank(final CharSequence cs) {
        int strLen;
        if (cs == null || (strLen = cs.length()) == 0) {
            return true;
        }
        for (int i = 0; i < strLen; i++) {
            if (Character.isWhitespace(cs.charAt(i)) == false) {
                return false;
            }
        }
        return true;
    }
    
	public static String splitDate(String date) {
		String regex = "";
		if (date.length() == 8) {
			regex = "(\\d{4})(\\d{2})(\\d{2})";
		} else if (date.length() == 6) {
			regex = "(\\d{4})(\\d{2})";
		}

		Matcher matcher = Pattern.compile(regex).matcher(date);
		if (matcher.find()) {
			if (date.length() == 8) {
				return matcher.group(1) + "-" + matcher.group(2) + "-" + matcher.group(3);
			}

			if (date.length() == 6) {
				return matcher.group(1) + "-" + matcher.group(2);
			}
		}

		return date;
	}

	public static String splitTelNo(String telNo) {
		telNo = StringUtils.isEmpty(telNo) ? "" : telNo.trim();
		if (telNo.length() <= 4 || telNo.length() > 8
				|| !telNo.startsWith("13") && !telNo.startsWith("14") && !telNo.startsWith("15")
						&& !telNo.startsWith("16") && !telNo.startsWith("17") && !telNo.startsWith("18")
						&& !telNo.startsWith("19")) {
			telNo = telNo.replaceAll("\\D", "")
					.replaceAll("^(02|050.|030.|0[0-1][1-9]|0[0-9]0|0[0-6][1-9])(\\d{3,4})(\\d{4})*$", "$1-$2-$3")
					.replaceAll("--", "-").replaceAll("-$", "");
		} else {
			telNo = telNo.replaceAll("\\D", "").replaceAll("^(\\d{4})(\\d{1,4})*$", "$1-$2");
		}

		return telNo;
	}

	public static String splitBizNo(String bizNo) {
		String regex = "";
		regex = "(\\d{3})(\\d{2})(\\d{5})";
		Matcher matcher = Pattern.compile(regex).matcher(bizNo);
		return matcher.find() ? matcher.group(1) + "-" + matcher.group(2) + "-" + matcher.group(3) : bizNo;
	}

	public static String[] splitTelNoAry(String telNo) {
		String regex = "";
		String[] rsltVal = new String[]{"", "", ""};
		if (telNo != null) {
			telNo = telNo.trim();
			if (telNo.startsWith("01")) {
				regex = "(01[016789])(\\d{3,4})(\\d{4}$)";
			} else {
				regex = "(\\d{2,3})(\\d{3,4})(\\d{4})";
			}

			Matcher matcher = Pattern.compile(regex).matcher(telNo.trim());
			if (matcher.find()) {
				rsltVal[0] = matcher.group(1);
				rsltVal[1] = matcher.group(2);
				rsltVal[2] = matcher.group(3);
			} else {
				String[] splitVal = telNo.trim().split("-");
				if (splitVal.length > 0) {
					for (int i = 0; i < splitVal.length && i < rsltVal.length; ++i) {
						rsltVal[i] = splitVal[i].trim();
					}
				}
			}
		}

		return rsltVal;
	}

	public static String splitRegNo(String regNo) {
		if (!StringUtils.isEmpty(regNo) && regNo.length() > 5) {
			regNo = regNo.substring(0, 6);
		}

		return regNo;
	}

	public static String replaceRegNoToAster(String regNo) {
		if (!StringUtils.isEmpty(regNo)) {
			regNo = regNo.replaceAll("^(\\d{6}).*", "$1*******");
		}

		return regNo;
	}

	public static String splitInfoSecurity(String strInfo, String strType) {
		String rsltVal = "";
		String[] splitVal = strInfo.trim().split("-");
		if (splitVal.length > 1) {
			for (int i = 0; i < splitVal.length; ++i) {
				if (i == 0) {
					rsltVal = splitVal[i].trim();
				} else if (i == 1 && "ssn".equals(strType)) {
					rsltVal = rsltVal + "-"
							+ RPad(splitVal[i].trim().substring(0, 1), splitVal[i].trim().length(), '*');
				} else {
					rsltVal = rsltVal + "-" + RPad("", splitVal[i].trim().length(), '*');
				}
			}
		} else if (splitVal.length == 1) {
			String tmpSSN = splitVal[0].trim();
			if ("ssn".equals(strType) && tmpSSN.length() >= 6) {
				splitVal = new String[]{tmpSSN.substring(0, 6), null};
				if (tmpSSN.length() >= 6) {
					splitVal[1] = tmpSSN.substring(6, tmpSSN.length());
				} else {
					splitVal[1] = "*******";
				}
			} else {
				splitVal = splitTelNoAry(splitVal[0].trim());
			}

			for (int i = 0; i < splitVal.length; ++i) {
				if (i == 0) {
					rsltVal = splitVal[i].trim();
				} else if (i == 1 && "ssn".equals(strType)) {
					rsltVal = rsltVal + "-" + RPad(splitVal[i].trim().substring(0, 1), 7, '*');
				} else {
					rsltVal = rsltVal + "-" + RPad("", splitVal[i].trim().length(), '*');
				}
			}
		}

		return rsltVal;
	}
	
	public static String RPad(String str, Integer length, char car) {
		if (str == null) {
			str = "";
		}

		while (str.length() < length) {
			str = str + String.valueOf(car);
		}

		return str;
	}

	public static String LPad(String str, Integer length, char car) {
		if (str == null) {
			str = "";
		}

		return String.format("%" + length + "s", str).replace(" ", String.valueOf(car));
	}	
	
	public static String cutString(String str, int maxLength) {
		if (str == null) {
			return "";
		} else {
			return str.length() > maxLength ? str.substring(0, maxLength) + "..." : str;
		}
	}	
	
	private static String getRandomValue(Random random) {
		String result = "";
		int type = random.nextInt(2);
		if (type == 0) {
			result = String.valueOf(charArr[random.nextInt(26)]);
		} else {
			result = String.valueOf(random.nextInt(10));
		}

		return result;
	}

	public static String editorsTrim(String str) {
		return str == null ? "" : str.trim().replace("\n", "").replace("&nbsp;", "").replace("<P></P>", "");
	}

	public static String rplc(String str, String n1, String n2) {
		if (str == null) {
			return "";
		} else {
			String tmp = str;
			StringBuffer sb = new StringBuffer();
			sb.append("");

			while (tmp.indexOf(n1) > -1) {
				int itmp = tmp.indexOf(n1);
				sb.append(tmp.substring(0, itmp));
				sb.append(n2);
				tmp = tmp.substring(itmp + n1.length());
			}

			sb.append(tmp);
			return sb.toString();
		}
	}

	public static String clobToHtml(String msg) {
		msg = rplc(msg, "\n", "<br>");
		msg = rplc(msg, " ", "&nbsp;");
		msg = rplc(msg, "\t", "&nbsp;&nbsp;&nbsp;&nbsp;");
		return msg;
	}

	public static String byteTranslater(long size) {
		NumberFormat nf = NumberFormat.getIntegerInstance();
		DecimalFormat df = new DecimalFormat("#,##0.00");
		int kbyteSize = 1024;
		double doubleSize = 0.0D;
		String returnSize = null;
		int intSize;
		if (size >= 1048576000L) {
			intSize = (new Long(size / 1048576000L)).intValue();
			return nf.format((long) intSize) + "GB";
		} else if (size > (long) (kbyteSize * 1024)) {
			intSize = (int) ((double) size / (double) (kbyteSize * 1024) * 100.0D);
			doubleSize = (double) intSize / 100.0D;
			returnSize = df.format(doubleSize);
			if (returnSize.lastIndexOf(".") != -1
					&& "00".equals(returnSize.substring(returnSize.length() - 2, returnSize.length()))) {
				returnSize = returnSize.substring(0, returnSize.lastIndexOf("."));
			}

			return returnSize + "MB";
		} else if (size > (long) kbyteSize) {
			intSize = (new Long(size / (long) kbyteSize)).intValue();
			return nf.format((long) intSize) + "KB";
		} else {
			return "1KB";
		}
	}
	
	public static String substringByBytes(String str, int beginBytes, int endBytes) {
	    if (str == null || str.length() == 0) {
	        return "";
	    }
	 

	     if (beginBytes < 0) {
	        beginBytes = 0;
	    }

	    if (endBytes < 1) {
	        return "";
	    }

	    int len = str.length();

	    int beginIndex = -1;
	    int endIndex = 0;

	    int curBytes = 0;
	    String ch = null;
	    for (int i = 0; i < len; i++) {
	        ch = str.substring(i, i + 1);
	        curBytes += ch.getBytes().length;
	 

	        if (beginIndex == -1 && curBytes >= beginBytes) {
	            beginIndex = i;
	        }

	        if (curBytes > endBytes) {
	            break;
	        } else {
	            endIndex = i + 1;
	        }
	    }
	 

	    return str.substring(beginIndex, endIndex);
	}	
	
    public static boolean equals(final CharSequence cs1, final CharSequence cs2) {
        if (cs1 == cs2) {
            return true;
        }
        if (cs1 == null || cs2 == null) {
            return false;
        }
        if (cs1.length() != cs2.length()) {
            return false;
        }
        if (cs1 instanceof String && cs2 instanceof String) {
            return cs1.equals(cs2);
        }
        // Step-wise comparison
        final int length = cs1.length();
        for (int i = 0; i < length; i++) {
            if (cs1.charAt(i) != cs2.charAt(i)) {
                return false;
            }
        }
        return true;
    }
    
}