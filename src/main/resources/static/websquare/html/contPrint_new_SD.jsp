<%@ page contentType="text/html;charset=UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <title>계약서 출력</title>
    <style>
        body {
            font-family: "맑은 고딕", sans-serif;
            font-size: 14px;
            padding: 40px;
        }
        h2 {
            text-align: center;
        }
    </style>
</head>
<body onload="window.print();">
    <h2>대 리 점 계 약 서</h2>
    <p>1. 계약명: ${param.contractName}</p>
    <p>2. 계약기간: ${param.contractPeriod}</p>
    <p>3. 계약금액: 개별계약(발주서)에서 정하는 바에 따름</p>
    <p>4. 납품일자 및 납품장소: 개별계약(발주서)에서 정하는 바에 따름</p>

    <br/>
    <p>공급자와 구매자는 ...</p>

    <p style="text-align: right;">${param.contractDate}</p>
    <p>첨부: ${param.attachment}</p>

    <table style="width: 100%;">
        <tr>
            <td>
                "대리점"<br/>
                ${param.agencyName}<br/>
                ${param.agencyAddress}<br/>
                대표이사 ${param.agencyCeo}
            </td>
            <td>
                "경동"<br/>
                ${param.buyerName}<br/>
                ${param.buyerAddress}<br/>
                대표이사 ${param.buyerCeo}
            </td>
        </tr>
    </table>

    <p>구매자 관리번호: ${param.purchaseNo}</p>
</body>
</html>