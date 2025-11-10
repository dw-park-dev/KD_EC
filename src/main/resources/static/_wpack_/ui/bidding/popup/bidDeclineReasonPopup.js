/*amd /ui/bidding/popup/bidDeclineReasonPopup.xml 1445 95cceb14fe8811507c4b4df48e4c103c6759b4c00ca3ac80bf2b837a882b7ca1 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'}},{T:1,N:'w2:workflowCollection'}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.btn_save_onclick = function (e) {
  com.win.confirm($p, "입찰을 포기하시겠습니까?", function (res) {
    if (res.clickValue) {
      let declineReason = txt_desc.getValue();
      if (com.util.isEmpty($p, declineReason)) {
        com.win.alert($p, "입찰포기사유를 입력하세요.");
        return;
      }
      com.win.closePopup($p, txt_desc.getValue());
    }
  });
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'pop_contents title-on'},E:[{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'xf:textarea',A:{id:'txt_desc',style:'width:100%;height:250px;margin-bottom:20px;',placeholder:'입찰포기사유 입력'}},{T:1,N:'xf:group',A:{class:'btnbox',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue pt',id:'btn_save',style:'',type:'button','ev:onclick':'scwin.btn_save_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]}]})