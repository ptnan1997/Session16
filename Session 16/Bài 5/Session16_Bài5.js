main();
function main(){
    let i = true;
    while(i){
        let stringUser = prompt('Nhập chuỗi kiểm tra đối xứng');
        if (stringUser === null){
            alert('Cảm ơn bạn đã sử dụng chương trình')
            break;
        }
        let inputUser = stringUser.trim();
        if (inputUser ===""){
            alert("Bạn chưa nhập gì! Vui lòng nhập một chuỗi.");
            continue;
        }
        const ketQua = isPalindrome(inputUser);

    // 3. Thông báo kết quả bằng alert
        if (ketQua) {
            alert(`"${inputUser}"\nLÀ chuỗi đối xứng (Palindrome)!\nĐọc xuôi hay ngược đều giống nhau.`);
        } else {
            alert(`"${inputUser}"\nKHÔNG phải chuỗi đối xứng.\nĐọc xuôi và ngược khác nhau.`);
        }   
    tiepTuc = confirm("Bạn có muốn kiểm tra chuỗi khác không?");
    }
}
function isPalindrome(str) {
  // Bước 1: Chuẩn hóa chuỗi
  let firstString = str
    .toLowerCase()                          // Chuyển về chữ thường
    .replace(/[^a-z0-9àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/gi, ''); 
    // Xóa hết ký tự đặc biệt, dấu câu, khoảng trắng, giữ lại chữ và số (có tiếng Việt)
  // Bước 2: Đảo ngược chuỗi
  let reversed = firstString.split('').reverse().join('');
  // Bước 3: So sánh
  return firstString === reversed;
}

