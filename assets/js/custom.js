$(document).ready(function() {
  $("#sendBtn").click(function() {
    let fullname = $("#fullname").val().trim();
    let email = $("#email").val().trim();
    let gender = $("input[name='gender']:checked").val();
    let subject = $("#check").val();
    let tieude = $("#tieude").val().trim();
    let noidung = $("#noidung").val().trim();

    let errorMsg = "";

    if (fullname === "") errorMsg += "• Vui lòng nhập họ tên.<br>";
    if (email === "") errorMsg += "• Vui lòng nhập email.<br>";
    if (!gender) errorMsg += "• Vui lòng chọn giới tính.<br>";
    if (subject === "") errorMsg += "• Vui lòng chọn chủ đề.<br>";
    if (tieude === "") errorMsg += "• Vui lòng nhập tiêu đề.<br>";
    if (noidung === "") errorMsg += "• Vui lòng nhập nội dung.<br>";

    if (errorMsg !== "") {
      $("#errorMsg").html(errorMsg).css("color", "red");
    } else {
      $("#errorMsg").html("Gửi thành công!").css("color", "green");
    }
  });
});//Làm câu 3 tại đây