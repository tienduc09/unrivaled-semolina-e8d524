window.ALL_300_PROBLEMS = [
  {
    "id": 1,
    "level": "Nhóm 001-010",
    "title": "001 - Viết chương trình để kiểm tra số nguyên dương hay âm.",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một số nguyên mà người dùng nhập vào là số dương hay số âm.",
    "hint": "**Đầu vào:**\n- Một số nguyên mà người dùng nhập vào.\n**Đầu ra:**\n- Thông báo cho người dùng biết số đó là số dương hay số âm.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình kiểm tra số nguyên dương hay âm\n\ndef check_number(n):\n    if n > 0:\n        return \"Số bạn nhập là số dương.\"\n    elif n < 0:\n        return \"Số bạn nhập là số âm.\"\n    else:\n        return \"Số bạn nhập là số không (không phải dương cũng không phải âm).\"\n\n# Nhập số nguyên từ người dùng\ntry:\n    number = int(input(\"Nhập một số nguyên: \"))\n    result = check_number(number)\n    print(result)\nexcept ValueError:\n    print(\"Vui lòng nhập một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 2,
    "level": "Nhóm 001-010",
    "title": "002 - Viết chương trình để kiểm tra số chẵn hay lẻ.",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một số nguyên mà người dùng nhập vào là số chẵn hay số lẻ.",
    "hint": "**Đầu vào:**\n- Một số nguyên mà người dùng nhập vào.\n**Đầu ra:**\n- Thông báo cho người dùng biết số đó là số chẵn hay số lẻ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình kiểm tra số chẵn hay lẻ\n\ndef check_even_odd(n):\n    if n % 2 == 0:\n        return \"Số bạn nhập là số chẵn.\"\n    else:\n        return \"Số bạn nhập là số lẻ.\"\n\n# Nhập số nguyên từ người dùng\ntry:\n    number = int(input(\"Nhập một số nguyên: \"))\n    result = check_even_odd(number)\n    print(result)\nexcept ValueError:\n    print(\"Vui lòng nhập một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 3,
    "level": "Nhóm 001-010",
    "title": "003 - Viết chương trình để tìm số lớn nhất trong ba số.",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm số lớn nhất trong ba số nguyên mà người dùng nhập vào.",
    "hint": "**Đầu vào:**\n- Ba số nguyên mà người dùng nhập vào.\n**Đầu ra:**\n- Thông báo cho người dùng biết số lớn nhất trong ba số đó.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tìm số lớn nhất trong ba số\n\ndef find_max_of_three(a, b, c):\n    if a >= b and a >= c:\n        return a\n    elif b >= a and b >= c:\n        return b\n    else:\n        return c\n\n# Nhập ba số nguyên từ người dùng\ntry:\n    num1 = int(input(\"Nhập số nguyên thứ nhất: \"))\n    num2 = int(input(\"Nhập số nguyên thứ hai: \"))\n    num3 = int(input(\"Nhập số nguyên thứ ba: \"))\n\n    max_number = find_max_of_three(num1, num2, num3)\n    print(f\"Số lớn nhất trong ba số là: {max_number}\")\nexcept ValueError:\n    print(\"Vui lòng nhập số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 4,
    "level": "Nhóm 001-010",
    "title": "004 - Chương trình tính tiền taxi dựa trên số km đã đi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính tiền taxi dựa trên số km mà người dùng đã đi. Giá cước taxi có thể được tính theo các mức giá khác nhau dựa trên số km đã đi.",
    "hint": "**Đầu vào:**\n- Số km mà người dùng đã đi (một số thực).\n**Đầu ra:**\n- Tổng tiền taxi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tính tiền taxi dựa trên số km đã đi\n\ndef calculate_taxi_fare(km):\n    if km <= 1:\n        fare = 10000\n    elif km <= 10:\n        fare = 10000 + (km - 1) * 8500\n    else:\n        fare = 10000 + 9 * 8500 + (km - 10) * 7500\n    return fare\n\n# Nhập số km từ người dùng\ntry:\n    distance = float(input(\"Nhập số km đã đi: \"))\n    if distance < 0:\n        print(\"Số km không hợp lệ. Vui lòng nhập số dương.\")\n    else:\n        total_fare = calculate_taxi_fare(distance)\n        print(f\"Tổng tiền taxi là: {total_fare} VNĐ\")\nexcept ValueError:\n    print(\"Vui lòng nhập một số hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 5,
    "level": "Nhóm 001-010",
    "title": "005 - Viết chương trình để tính điểm trung bình và xếp loại học sinh.",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính điểm trung bình của học sinh dựa trên các điểm số của các môn học và xếp loại học sinh dựa trên điểm trung bình.",
    "hint": "**Đầu vào:**\n- Điểm số của các môn học (một danh sách các số thực).\n**Đầu ra:**\n- Điểm trung bình.\n- Xếp loại học sinh.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tính điểm trung bình và xếp loại học sinh\n\n# Hàm tính toán\ndef calculate_average(scores):\n    return sum(scores) / len(scores)\n\n# Hàm phân loại\ndef classify_student(average):\n    if average >= 8.5:\n        return \"Xuất sắc\"\n    elif average >= 7.0:\n        return \"Giỏi\"\n    elif average >= 5.5:\n        return \"Khá\"\n    elif average >= 4.0:\n        return \"Trung bình\"\n    else:\n        return \"Yếu\"\n\n# Nhập điểm số từ người dùng\ntry:\n    scores = []\n    num_subjects = int(input(\"Nhập số lượng môn học: \"))\n    if num_subjects <= 0:\n        print(\"Số lượng môn học phải lớn hơn 0.\")\n    else:\n        for i in range(num_subjects):\n            score = float(input(f\"Nhập điểm môn học thứ {i+1}: \"))\n            if score < 0 or score > 10:\n                print(\"Điểm số phải từ 0 đến 10. Vui lòng nhập lại.\")\n                break\n            scores.append(score)\n\n        if len(scores) == num_subjects:\n            average_score = calculate_average(scores)\n            classification = classify_student(average_score)\n            print(f\"Điểm trung bình: {average_score:.2f}\")\n            print(f\"Xếp loại: {classification}\")\nexcept ValueError:\n    print(\"Vui lòng nhập một số hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 6,
    "level": "Nhóm 001-010",
    "title": "006 - Viết chương trình để in bảng cửu chương",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để in bảng cửu chương từ 1 đến 10. Bảng cửu chương là bảng nhân, nơi mỗi số từ 1 đến 10 được nhân với các số từ 1 đến 10.",
    "hint": "**Đầu vào:**\n- Không có đầu vào từ người dùng.\n**Đầu ra:**\n- In ra bảng cửu chương từ 1 đến 10.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình in bảng cửu chương từ 1 đến 10\n\ndef print_multiplication_table():\n    for i in range(1, 11):\n        print(f\"Bảng cửu chương {i}:\")\n        for j in range(1, 11):\n            print(f\"{i} x {j} = {i * j}\")\n        print()  # In dòng trống để ngăn cách giữa các bảng cửu chương\n\n# Gọi hàm để in bảng cửu chương\nprint_multiplication_table()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 7,
    "level": "Nhóm 001-010",
    "title": "007 - Viết chương trình để kiểm tra một năm có phải năm nhuận không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một năm có phải là năm nhuận hay không.\n\nMột năm là năm nhuận nếu:\n\n1. Năm đó chia hết cho 4 và không chia hết cho 100, hoặc\n2. Năm đó chia hết cho 400.",
    "hint": "**Đầu vào:**\n- Một năm (một số nguyên).\n**Đầu ra:**\n- Thông báo cho người dùng biết năm đó có phải là năm nhuận hay không.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình kiểm tra năm nhuận\n\ndef is_leap_year(year):\n    if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):\n        return True\n    else:\n        return False\n\n# Nhập năm từ người dùng\ntry:\n    year = int(input(\"Nhập một năm: \"))\n    if is_leap_year(year):\n        print(f\"Năm {year} là năm nhuận.\")\n    else:\n        print(f\"Năm {year} không phải là năm nhuận.\")\nexcept ValueError:\n    print(\"Vui lòng nhập một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 8,
    "level": "Nhóm 001-010",
    "title": "008 - Viết chương trình để đếm số lượng số chẵn và lẻ trong một danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số lượng số chẵn và số lẻ trong một danh sách các số nguyên.",
    "hint": "**Đầu vào:**\n- Một danh sách các số nguyên.\n**Đầu ra:**\n- Số lượng số chẵn.\n- Số lượng số lẻ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình đếm số lượng số chẵn và số lẻ trong một danh sách\n\ndef count_even_odd(numbers):\n    count_even = 0\n    count_odd = 0\n    for number in numbers:\n        if number % 2 == 0:\n            count_even += 1\n        else:\n            count_odd += 1\n    return count_even, count_odd\n\n# Nhập danh sách các số nguyên từ người dùng\ntry:\n    input_list = input(\"Nhập các số nguyên, cách nhau bằng dấu cách: \")\n    numbers = [int(num) for num in input_list.split()]\n\n    even_count, odd_count = count_even_odd(numbers)\n    print(f\"Số lượng số chẵn: {even_count}\")\n    print(f\"Số lượng số lẻ: {odd_count}\")\nexcept ValueError:\n    print(\"Vui lòng nhập các số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 9,
    "level": "Nhóm 001-010",
    "title": "009 - Viết chương trình để in tất cả các số nguyên tố từ 1 đến 100",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để in tất cả các số nguyên tố từ 1 đến 100.",
    "hint": "**Đầu vào:**\n- Không có đầu vào từ người dùng.\n**Đầu ra:**\n- In ra tất cả các số nguyên tố từ 1 đến 100.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình in tất cả các số nguyên tố từ 1 đến 100\n\ndef is_prime(n):\n    if n <= 1:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\ndef print_primes_up_to_100():\n    for number in range(1, 101):\n        if is_prime(number):\n            print(number, end=' ')\n    print()  # Dòng mới sau khi in xong tất cả các số nguyên tố\n\n# Gọi hàm để in các số nguyên tố từ 1 đến 100\nprint_primes_up_to_100()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 10,
    "level": "Nhóm 001-010",
    "title": "010 - Viết chương trình để tìm ước số chung lớn nhất (USCLN) của hai số",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm ước số chung lớn nhất (USCLN) của hai số nguyên.",
    "hint": "Để tìm USCLN, ta có thể sử dụng thuật toán Euclid, một phương pháp hiệu quả và dễ hiểu:\n1. Nếu b = 0 thì USCLN(a, b) = a.\n2. Ngược lại, tính USCLN(b, a % b).",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tìm ước số chung lớn nhất (USCLN) của hai số nguyên\n\ndef gcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\n# Nhập hai số nguyên từ người dùng\ntry:\n    num1 = int(input(\"Nhập số thứ nhất: \"))\n    num2 = int(input(\"Nhập số thứ hai: \"))\n\n    uscln = gcd(num1, num2)\n    print(f\"Ước số chung lớn nhất của {num1} và {num2} là: {uscln}\")\nexcept ValueError:\n    print(\"Vui lòng nhập các số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 11,
    "level": "Nhóm 011-020",
    "title": "011 - Viết hàm để tính giai thừa của một số",
    "desc": "Bài tập yêu cầu bạn viết một hàm để tính giai thừa của một số nguyên. Giai thừa của một số nguyên dương n (ký hiệu là n!) là tích của tất cả các số nguyên dương từ 1 đến n.",
    "hint": "Để tính giai thừa của một số nguyên dương n, ta có thể sử dụng hai phương pháp:\n1. Sử dụng vòng lặp.\n2. Sử dụng đệ quy.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tính giai thừa của một số nguyên sử dụng vòng lặp\n\ndef factorial_iterative(n):\n    if n < 0:\n        return \"Giai thừa không xác định cho số âm\"\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\n# Nhập số nguyên dương từ người dùng\ntry:\n    number = int(input(\"Nhập một số nguyên dương: \"))\n    if number < 0:\n        print(\"Giai thừa không xác định cho số âm\")\n    else:\n        print(f\"Giai thừa của {number} là: {factorial_iterative(number)}\")\nexcept ValueError:\n    print(\"Vui lòng nhập một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 12,
    "level": "Nhóm 011-020",
    "title": "012 - Viết hàm để tính tổng các số từ 1 đến n",
    "desc": "Bài tập yêu cầu bạn viết một hàm để tính tổng các số từ 1 đến n.",
    "hint": "Để tính tổng các số từ 1 đến n, ta có thể sử dụng công thức tính tổng của một dãy số liên tiếp hoặc sử dụng vòng lặp để tính tổng.\nCông thức tính tổng của các số từ 1 đến n là: `Tổng = (n * (n + 1))/2`",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tính tổng các số từ 1 đến n\n\ndef sum_of_numbers(n):\n    if n < 1:\n        return \"Vui lòng nhập một số nguyên dương lớn hơn hoặc bằng 1.\"\n    return n * (n + 1) // 2\n\n# Nhập số nguyên dương từ người dùng\ntry:\n    number = int(input(\"Nhập một số nguyên dương: \"))\n    if number < 1:\n        print(\"Vui lòng nhập một số nguyên dương lớn hơn hoặc bằng 1.\")\n    else:\n        print(f\"Tổng các số từ 1 đến {number} là: {sum_of_numbers(number)}\")\nexcept ValueError:\n    print(\"Vui lòng nhập một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 13,
    "level": "Nhóm 011-020",
    "title": "013 - Viết hàm để kiểm tra một số có phải là số nguyên tố không",
    "desc": "Bài tập yêu cầu bạn viết một hàm để kiểm tra xem một số có phải là số nguyên tố hay không.",
    "hint": "Để kiểm tra xem một số `n` có phải là số nguyên tố hay không, bạn có thể làm theo các bước sau:\n1. Nếu `n` nhỏ hơn hoặc bằng 1, thì `n` không phải là số nguyên tố.\n2. Nếu `n` là 2 hoặc 3, thì `n` là số nguyên tố.\n3. Nếu `n` chia hết cho 2 hoặc 3, thì `n` không phải là số nguyên tố.\n4. Kiểm tra các số lẻ từ 5 đến căn bậc hai của `n`. Nếu `n` chia hết cho bất kỳ số nào trong khoảng này, thì `n` không phải là số nguyên tố.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình kiểm tra một số có phải là số nguyên tố không\n\ndef is_prime(n):\n    if n <= 1:\n        return False\n    if n <= 3:\n        return True\n    if n % 2 == 0 or n % 3 == 0:\n        return False\n    i = 5\n    while i * i <= n:\n        if n % i == 0 or n % (i + 2) == 0:\n            return False\n        i += 6\n    return True\n\n# Nhập số nguyên từ người dùng\ntry:\n    number = int(input(\"Nhập một số nguyên: \"))\n    if is_prime(number):\n        print(f\"{number} là số nguyên tố.\")\n    else:\n        print(f\"{number} không phải là số nguyên tố.\")\nexcept ValueError:\n    print(\"Vui lòng nhập một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 14,
    "level": "Nhóm 011-020",
    "title": "014 - Viết hàm để tìm số lớn nhất trong một danh sách",
    "desc": "Bài tập yêu cầu bạn viết một hàm để tìm số lớn nhất trong một danh sách các số.",
    "hint": "Để tìm số lớn nhất trong một danh sách, ta có thể duyệt qua tất cả các phần tử của danh sách và so sánh để tìm ra số lớn nhất.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tìm số lớn nhất trong một danh sách\n\ndef find_max(numbers):\n    if not numbers:\n        return \"Danh sách rỗng, không có số lớn nhất.\"\n    max_number = numbers[0]\n    for num in numbers:\n        if num > max_number:\n            max_number = num\n    return max_number\n\n# Nhập danh sách các số từ người dùng\ntry:\n    input_numbers = input(\"Nhập các số, cách nhau bởi dấu cách: \")\n    numbers = [float(num) for num in input_numbers.split()]\n\n    if not numbers:\n        print(\"Danh sách rỗng, không có số lớn nhất.\")\n    else:\n        max_number = find_max(numbers)\n        print(f\"Số lớn nhất trong danh sách là: {max_number}\")\nexcept ValueError:\n    print(\"Vui lòng nhập các số hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 15,
    "level": "Nhóm 011-020",
    "title": "015 - Viết hàm để tính tổng các chữ số của một số",
    "desc": "Bài tập yêu cầu bạn viết một hàm để tính tổng các chữ số của một số.",
    "hint": "Để tính tổng các chữ số của một số nguyên, ta có thể tách từng chữ số của số đó và cộng lại với nhau.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tính tổng các chữ số của một số\n\ndef sum_of_digits(n):\n    # Đảm bảo n là số dương\n    n = abs(n)\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total\n\n# Nhập số nguyên từ người dùng\ntry:\n    number = int(input(\"Nhập một số nguyên: \"))\n    print(f\"Tổng các chữ số của {number} là: {sum_of_digits(number)}\")\nexcept ValueError:\n    print(\"Vui lòng nhập một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 16,
    "level": "Nhóm 011-020",
    "title": "016 - Viết hàm để kiểm tra một chuỗi có phải là palindrome không",
    "desc": "Bài tập yêu cầu bạn viết một hàm để kiểm tra xem một chuỗi có phải là palindrome hay không. Một chuỗi palindrome là chuỗi đọc xuôi và ngược đều giống nhau, chẳng hạn như \"madam\" hoặc \"racecar\".",
    "hint": "Để kiểm tra một chuỗi có phải là palindrome hay không, ta có thể làm theo các bước sau:\n1. Chuyển chuỗi về cùng một dạng chuẩn (ví dụ: chuyển tất cả ký tự về chữ thường và loại bỏ các ký tự không phải chữ cái và số).\n2. So sánh chuỗi với chuỗi đảo ngược của nó.\n3. Nếu hai chuỗi giống nhau, chuỗi ban đầu là palindrome.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình kiểm tra một chuỗi có phải là palindrome không\n\ndef is_palindrome(s):\n    # Chuyển tất cả ký tự về chữ thường và loại bỏ các ký tự không phải chữ cái và số\n    s = ''.join(char.lower() for char in s if char.isalnum())\n    # So sánh chuỗi với chuỗi đảo ngược của nó\n    return s == s[::-1]\n\n# Nhập chuỗi từ người dùng\ninput_string = input(\"Nhập một chuỗi: \")\n\nif is_palindrome(input_string):\n    print(f'\"{input_string}\" là palindrome.')\nelse:\n    print(f'\"{input_string}\" không phải là palindrome.')",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 17,
    "level": "Nhóm 011-020",
    "title": "017 - Viết hàm để tính lũy thừa của một số",
    "desc": "Bài tập yêu cầu bạn viết một hàm để tính lũy thừa của một số. Cụ thể, hàm này sẽ nhận vào hai tham số: cơ số (`base`) và số mũ (`exponent`), và trả về kết quả của phép tính.",
    "hint": "Để tính lũy thừa của một số, ta có thể sử dụng vòng lặp hoặc hàm tích hợp sẵn trong Python như `pow()`. Ở đây, chúng ta sẽ sử dụng vòng lặp để thực hiện phép tính lũy thừa nhằm minh họa cách tính toán bằng cách nhân lặp lại.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình tính lũy thừa của một số\n\ndef power(base, exponent):\n    result = 1\n    for _ in range(abs(exponent)):\n        result *= base\n    if exponent < 0:\n        result = 1 / result\n    return result\n\n# Nhập cơ số và số mũ từ người dùng\ntry:\n    base = float(input(\"Nhập cơ số: \"))\n    exponent = int(input(\"Nhập số mũ: \"))\n    print(f\"{base} ^ {exponent} = {power(base, exponent)}\")\nexcept ValueError:\n    print(\"Vui lòng nhập cơ số là một số và số mũ là một số nguyên hợp lệ.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 18,
    "level": "Nhóm 011-020",
    "title": "018 - Viết hàm để chuyển đổi độ C sang độ F",
    "desc": "Bài tập yêu cầu bạn viết một hàm để chuyển đổi nhiệt độ từ độ Celsius (°C) sang độ Fahrenheit (°F). Công thức chuyển đổi giữa độ Celsius và độ Fahrenheit là: `F = (C * 9/5) + 32`",
    "hint": "Để chuyển đổi nhiệt độ từ độ Celsius sang độ Fahrenheit, ta có thể làm theo các bước sau:\n1. Nhập nhiệt độ tính bằng độ Celsius từ người dùng.\n2. Sử dụng hàm để tính và chuyển đổi sang độ Fahrenheit.\n3. In ra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Chương trình chuyển đổi độ Celsius sang độ Fahrenheit\n\ndef celsius_to_fahrenheit(celsius):\n    return celsius * 9 / 5 + 32\n\n# Nhập nhiệt độ tính bằng độ Celsius từ người dùng\ntry:\n    celsius = float(input(\"Nhập nhiệt độ tính bằng độ Celsius: \"))\n    fahrenheit = celsius_to_fahrenheit(celsius)\n    print(f\"{celsius}°C bằng {fahrenheit}°F\")\nexcept ValueError:\n    print(\"Vui lòng nhập một giá trị hợp lệ cho độ Celsius.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 19,
    "level": "Nhóm 011-020",
    "title": "019 - Viết hàm để tính chu vi và diện tích hình tròn",
    "desc": "Bài tập yêu cầu bạn viết hai hàm để tính chu vi và diện tích của hình tròn. Để làm điều này, ta cần biết bán kính của hình tròn. Công thức để tính chu vi và diện tích của hình tròn như sau:\n\n- Chu vi (C) của hình tròn: `C = 2 * pi * r`\n- Diện tích (A) của hình tròn: `A = pi * r^2`\n\nTrong đó, `r` là bán kính và `pi` có giá trị xấp xỉ `3.14159`.",
    "hint": "Để tính chu vi và diện tích của hình tròn:\n1. Nhập bán kính từ người dùng.\n2. Sử dụng hàm để tính chu vi và diện tích.\n3. In ra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import math\n\n# Hàm tính chu vi hình tròn\ndef circumference(radius):\n    return 2 * math.pi * radius\n\n# Hàm tính diện tích hình tròn\ndef area(radius):\n    return math.pi * radius * radius\n\n# Nhập bán kính từ người dùng\ntry:\n    radius = float(input(\"Nhập bán kính của hình tròn: \"))\n    if radius < 0:\n        print(\"Bán kính phải là một số không âm.\")\n    else:\n        circ = circumference(radius)\n        ar = area(radius)\n        print(f\"Chu vi của hình tròn là: {circ}\")\n        print(f\"Diện tích của hình tròn là: {ar}\")\nexcept ValueError:\n    print(\"Vui lòng nhập một giá trị hợp lệ cho bán kính.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 20,
    "level": "Nhóm 011-020",
    "title": "020 - Viết hàm để tính chu vi và diện tích hình chữ nhật",
    "desc": "Bài tập yêu cầu bạn viết hai hàm để tính chu vi và diện tích của hình chữ nhật. Để làm điều này, ta cần biết chiều dài và chiều rộng của hình chữ nhật. Công thức để tính chu vi và diện tích của hình chữ nhật như sau:\n\n- Chu vi (P) của hình chữ nhật: `P = 2 * (dài + rộng)`\n- Diện tích (A) của hình chữ nhật: `A = dài * rộng`",
    "hint": "Để tính chu vi và diện tích của hình chữ nhật:\n1. Nhập chiều dài và chiều rộng từ người dùng.\n2. Sử dụng hàm để tính chu vi và diện tích.\n3. In ra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Hàm tính chu vi hình chữ nhật\ndef rectangle_perimeter(length, width):\n    return 2 * (length + width)\n\n# Hàm tính diện tích hình chữ nhật\ndef rectangle_area(length, width):\n    return length * width\n\n# Nhập chiều dài và chiều rộng từ người dùng\ntry:\n    length = float(input(\"Nhập chiều dài của hình chữ nhật: \"))\n    width = float(input(\"Nhập chiều rộng của hình chữ nhật: \"))\n\n    if length < 0 or width < 0:\n        print(\"Chiều dài và chiều rộng phải là những số không âm.\")\n    else:\n        perimeter = rectangle_perimeter(length, width)\n        area = rectangle_area(length, width)\n        print(f\"Chu vi của hình chữ nhật là: {perimeter}\")\n        print(f\"Diện tích của hình chữ nhật là: {area}\")\nexcept ValueError:\n    print(\"Vui lòng nhập một giá trị hợp lệ cho chiều dài và chiều rộng.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 21,
    "level": "Nhóm 021-030",
    "title": "021 - Viết chương trình để tạo danh sách các số từ 1 đến 100",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tạo danh sách các số từ 1 đến 100.",
    "hint": "Để tạo một danh sách các số từ 1 đến 100, ta có thể sử dụng vòng lặp `for` hoặc sử dụng hàm tích hợp sẵn của Python như `range()` kết hợp với `list()`. Hàm `range(start, stop)` trả về một dãy số bắt đầu từ `start` và kết thúc trước `stop`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Tạo danh sách các số từ 1 đến 100\nnumbers = list(range(1, 101))\n\n# In danh sách ra màn hình\nprint(numbers)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 22,
    "level": "Nhóm 021-030",
    "title": "022 - Viết chương trình để thêm một phần tử vào cuối danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thêm một phần tử vào cuối danh sách. Trong Python, bạn có thể sử dụng phương thức `append()` của đối tượng danh sách (list) để thêm một phần tử vào cuối danh sách.",
    "hint": "Để thêm một phần tử vào cuối danh sách:\n1. Khởi tạo danh sách ban đầu.\n2. Nhập phần tử muốn thêm từ người dùng.\n3. Sử dụng phương thức `append()` để thêm phần tử vào cuối danh sách.\n4. In ra danh sách sau khi thêm phần tử.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách ban đầu\nmy_list = [1, 2, 3, 4, 5]\n\n# Nhập phần tử muốn thêm từ người dùng\nnew_element = input(\"Nhập phần tử muốn thêm vào danh sách: \")\n\n# Thêm phần tử vào cuối danh sách\nmy_list.append(new_element)\n\n# In danh sách sau khi thêm phần tử\nprint(\"Danh sách sau khi thêm phần tử:\", my_list)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 23,
    "level": "Nhóm 021-030",
    "title": "023 - Viết chương trình để thêm một phần tử vào đầu danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thêm một phần tử vào đầu danh sách. Trong Python, bạn có thể sử dụng phương thức `insert()` của đối tượng danh sách (list) để chèn một phần tử vào vị trí đầu tiên của danh sách.",
    "hint": "Để thêm một phần tử vào đầu danh sách:\n1. Khởi tạo danh sách ban đầu.\n2. Nhập phần tử muốn thêm từ người dùng.\n3. Sử dụng phương thức `insert()` để chèn phần tử vào đầu danh sách.\n4. In ra danh sách sau khi thêm phần tử.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách ban đầu\nmy_list = [1, 2, 3, 4, 5]\n\n# Nhập phần tử muốn thêm từ người dùng\nnew_element = input(\"Nhập phần tử muốn thêm vào đầu danh sách: \")\n\n# Thêm phần tử vào đầu danh sách\nmy_list.insert(0, new_element)\n\n# In danh sách sau khi thêm phần tử\nprint(\"Danh sách sau khi thêm phần tử:\", my_list)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 24,
    "level": "Nhóm 021-030",
    "title": "024 - Viết chương trình để xóa một phần tử khỏi danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để xóa một phần tử khỏi danh sách. Trong Python, bạn có thể sử dụng phương thức `remove()` của đối tượng danh sách (list) để xóa một phần tử cụ thể.",
    "hint": "Để xóa một phần tử khỏi danh sách:\n1. Khởi tạo danh sách ban đầu.\n2. Nhập phần tử muốn xóa từ người dùng.\n3. Sử dụng phương thức `remove()` để xóa phần tử khỏi danh sách.\n4. Kiểm tra nếu phần tử không tồn tại trong danh sách thì in ra thông báo lỗi.\n5. In ra danh sách sau khi xóa phần tử.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách ban đầu\nmy_list = [1, 2, 3, 4, 5]\n\n# Nhập phần tử muốn xóa từ người dùng\nelement_to_remove = input(\"Nhập phần tử muốn xóa khỏi danh sách: \")\n\n# Chuyển đổi phần tử nhập vào từ người dùng thành kiểu dữ liệu tương ứng\ntry:\n    # Cố gắng chuyển đổi phần tử nhập vào thành số nguyên\n    element_to_remove = int(element_to_remove)\nexcept ValueError:\n    try:\n        # Nếu không phải số nguyên, cố gắng chuyển đổi thành số thực\n        element_to_remove = float(element_to_remove)\n    except ValueError:\n        # Nếu không phải số thực, giữ nguyên dưới dạng chuỗi\n        pass\n\n# Xóa phần tử khỏi danh sách nếu tồn tại\nif element_to_remove in my_list:\n    my_list.remove(element_to_remove)\n    print(\"Danh sách sau khi xóa phần tử:\", my_list)\nelse:\n    print(\"Phần tử không tồn tại trong danh sách.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 25,
    "level": "Nhóm 021-030",
    "title": "025 - Viết chương trình để sắp xếp danh sách theo thứ tự tăng dần",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để sắp xếp một danh sách theo thứ tự tăng dần. Trong Python, bạn có thể sử dụng phương thức `sort()` của đối tượng danh sách (list) để sắp xếp danh sách theo thứ tự tăng dần.",
    "hint": "Để sắp xếp một danh sách theo thứ tự tăng dần:\n1. Khởi tạo danh sách ban đầu.\n2. Sử dụng phương thức `sort()` để sắp xếp danh sách theo thứ tự tăng dần.\n3. In ra danh sách sau khi sắp xếp.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách ban đầu\nmy_list = [34, 1, 23, 4, 3, 12, 45, 33, 6, 22]\n\n# In danh sách ban đầu\nprint(\"Danh sách ban đầu:\", my_list)\n\n# Sắp xếp danh sách theo thứ tự tăng dần\nmy_list.sort()\n\n# In danh sách sau khi sắp xếp\nprint(\"Danh sách sau khi sắp xếp tăng dần:\", my_list)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 26,
    "level": "Nhóm 021-030",
    "title": "026 - Viết chương trình để sắp xếp danh sách theo thứ tự giảm dần",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để sắp xếp một danh sách theo thứ tự giảm dần và trước đó xáo trộn ngẫu nhiên danh sách. Trong Python, bạn có thể sử dụng phương thức `sort(reverse=True)` của đối tượng danh sách (list) để sắp xếp danh sách theo thứ tự giảm dần và sử dụng hàm `shuffle()` từ module `random` để xáo trộn danh sách.",
    "hint": "Để xáo trộn và sắp xếp một danh sách theo thứ tự giảm dần:\n1. Khởi tạo danh sách ban đầu.\n2. Xáo trộn ngẫu nhiên danh sách bằng hàm `shuffle()`.\n3. Sử dụng phương thức `sort(reverse=True)` để sắp xếp danh sách theo thứ tự giảm dần.\n4. In ra danh sách sau khi xáo trộn và sắp xếp.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import random\n\n# Khởi tạo danh sách ban đầu\nmy_list = [34, 1, 23, 4, 3, 12, 45, 33, 6, 22]\n\n# In danh sách ban đầu\nprint(\"Danh sách ban đầu:\", my_list)\n\n# Xáo trộn ngẫu nhiên danh sách\nrandom.shuffle(my_list)\nprint(\"Danh sách sau khi xáo trộn:\", my_list)\n\n# Sắp xếp danh sách theo thứ tự giảm dần\nmy_list.sort(reverse=True)\n\n# In danh sách sau khi sắp xếp\nprint(\"Danh sách sau khi sắp xếp giảm dần:\", my_list)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 27,
    "level": "Nhóm 021-030",
    "title": "027 - Viết chương trình để tìm phần tử lớn nhất trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm phần tử lớn nhất trong danh sách. Trong Python, bạn có thể sử dụng hàm tích hợp `max()` để tìm phần tử lớn nhất trong danh sách.",
    "hint": "Để tìm phần tử lớn nhất trong danh sách:\n1. Khởi tạo danh sách ban đầu.\n2. Sử dụng hàm `max()` để tìm phần tử lớn nhất trong danh sách.\n3. In ra phần tử lớn nhất.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách ban đầu\nmy_list = [34, 1, 23, 4, 3, 12, 45, 33, 6, 22]\n\n# Tìm phần tử lớn nhất trong danh sách\nmax_element = max(my_list)\n\n# In ra phần tử lớn nhất\nprint(\"Phần tử lớn nhất trong danh sách là:\", max_element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 28,
    "level": "Nhóm 021-030",
    "title": "028 - Viết chương trình để tìm phần tử nhỏ nhất trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm phần tử nhỏ nhất trong danh sách. Trong Python, bạn có thể sử dụng hàm tích hợp `min()` để tìm phần tử nhỏ nhất trong danh sách.",
    "hint": "Để tìm phần tử nhỏ nhất trong danh sách:\n1. Khởi tạo danh sách ban đầu.\n2. Sử dụng hàm `min()` để tìm phần tử nhỏ nhất trong danh sách.\n3. In ra phần tử nhỏ nhất.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách ban đầu\nmy_list = [34, 1, 23, 4, 3, 12, 45, 33, 6, 22]\n\n# Tìm phần tử nhỏ nhất trong danh sách\nmin_element = min(my_list)\n\n# In ra phần tử nhỏ nhất\nprint(\"Phần tử nhỏ nhất trong danh sách là:\", min_element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 29,
    "level": "Nhóm 021-030",
    "title": "029 - Viết chương trình để tính tổng các phần tử trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính tổng các phần tử trong danh sách. Trong Python, bạn có thể sử dụng hàm tích hợp `sum()` để tính tổng các phần tử của danh sách. Chương trình cũng yêu cầu khởi tạo danh sách với các phần tử có giá trị ngẫu nhiên.",
    "hint": "Để tính tổng các phần tử trong danh sách có giá trị ngẫu nhiên:\n1. Khởi tạo danh sách với các phần tử ngẫu nhiên.\n2. Sử dụng hàm `sum()` để tính tổng các phần tử trong danh sách.\n3. In ra tổng các phần tử.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import random\n\n# Khởi tạo danh sách với các phần tử ngẫu nhiên\n# Giả sử danh sách có 10 phần tử với giá trị từ 1 đến 100\nmy_list = [random.randint(1, 100) for _ in range(10)]\n\n# In danh sách ban đầu\nprint(\"Danh sách ban đầu:\", my_list)\n\n# Tính tổng các phần tử trong danh sách\ntotal_sum = sum(my_list)\n\n# In ra tổng các phần tử\nprint(\"Tổng các phần tử trong danh sách là:\", total_sum)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 30,
    "level": "Nhóm 021-030",
    "title": "030 - Viết chương trình để đếm số lần xuất hiện của một phần tử trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số lần xuất hiện của một phần tử trong danh sách. Trong Python, bạn có thể sử dụng phương thức `count()` của đối tượng danh sách (list) để đếm số lần xuất hiện của một phần tử cụ thể.",
    "hint": "Để đếm số lần xuất hiện của một phần tử trong danh sách:\n1. Khởi tạo danh sách ban đầu.\n2. Nhập phần tử muốn đếm từ người dùng.\n3. Sử dụng phương thức `count()` để đếm số lần xuất hiện của phần tử trong danh sách.\n4. In ra số lần xuất hiện của phần tử.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách ban đầu\nmy_list = [1, 3, 7, 8, 7, 5, 6, 7, 2, 7, 10]\n\n# In danh sách ban đầu\nprint(\"Danh sách ban đầu:\", my_list)\n\n# Nhập phần tử muốn đếm số lần xuất hiện từ người dùng\nelement_to_count = input(\"Nhập phần tử muốn đếm số lần xuất hiện: \")\n\n# Chuyển đổi phần tử nhập vào từ người dùng thành kiểu dữ liệu tương ứng\ntry:\n    # Cố gắng chuyển đổi phần tử nhập vào thành số nguyên\n    element_to_count = int(element_to_count)\nexcept ValueError:\n    try:\n        # Nếu không phải số nguyên, cố gắng chuyển đổi thành số thực\n        element_to_count = float(element_to_count)\n    except ValueError:\n        # Nếu không phải số thực, giữ nguyên dưới dạng chuỗi\n        pass\n\n# Đếm số lần xuất hiện của phần tử trong danh sách\ncount = my_list.count(element_to_count)\n\n# In ra số lần xuất hiện của phần tử\nprint(f\"Phần tử {element_to_count} xuất hiện {count} lần trong danh sách.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 31,
    "level": "Nhóm 031-040",
    "title": "031 - Viết chương trình để tạo một tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tạo một tuple trong Python. Tuple là một kiểu dữ liệu tương tự như danh sách (list), nhưng khác ở chỗ tuple là bất biến (immutable), nghĩa là các phần tử trong tuple không thể thay đổi sau khi đã được tạo.",
    "hint": "Để tạo một tuple trong Python:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. In ra tuple đã tạo.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (1, 2, 3, 4, 5)\n\n# In tuple đã tạo\nprint(\"Tuple đã tạo:\", my_tuple)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 32,
    "level": "Nhóm 031-040",
    "title": "032 - Viết chương trình để truy cập một phần tử trong tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để truy cập một phần tử trong tuple. Tuple là một kiểu dữ liệu tương tự như danh sách (list), nhưng khác ở chỗ tuple là bất biến (immutable). Để truy cập một phần tử trong tuple, bạn có thể sử dụng chỉ số (index) của phần tử đó.",
    "hint": "Để truy cập một phần tử trong tuple:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. Sử dụng chỉ số để truy cập phần tử cụ thể trong tuple.\n3. In ra phần tử đã truy cập.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (10, 20, 30, 40, 50)\n\n# Truy cập phần tử ở vị trí thứ 2 (chỉ số bắt đầu từ 0)\nelement = my_tuple[2]\n\n# In ra phần tử đã truy cập\nprint(\"Phần tử ở vị trí thứ 2 trong tuple là:\", element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 33,
    "level": "Nhóm 031-040",
    "title": "033 - Viết chương trình để nối hai tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để nối hai tuple trong Python. Tuple là một kiểu dữ liệu bất biến (immutable), nhưng bạn có thể nối hai tuple lại với nhau để tạo ra một tuple mới.",
    "hint": "Để nối hai tuple:\n1. Khởi tạo hai tuple với các phần tử mong muốn.\n2. Sử dụng toán tử `+` để nối hai tuple lại với nhau.\n3. In ra tuple kết quả sau khi nối.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo hai tuple\ntuple1 = (1, 2, 3)\ntuple2 = (4, 5, 6)\n\n# Nối hai tuple lại với nhau\ncombined_tuple = tuple1 + tuple2\n\n# In ra tuple kết quả\nprint(\"Tuple sau khi nối:\", combined_tuple)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 34,
    "level": "Nhóm 031-040",
    "title": "034 - Viết chương trình để lấy độ dài của một tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy độ dài của một tuple trong Python. Độ dài của tuple là số lượng phần tử trong tuple. Bạn có thể sử dụng hàm tích hợp `len()` để lấy độ dài của tuple.",
    "hint": "Để lấy độ dài của một tuple:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. Sử dụng hàm `len()` để lấy độ dài của tuple.\n3. In ra độ dài của tuple.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (10, 20, 30, 40, 50)\n\n# Lấy độ dài của tuple\ntuple_length = len(my_tuple)\n\n# In ra độ dài của tuple\nprint(\"Độ dài của tuple là:\", tuple_length)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 35,
    "level": "Nhóm 031-040",
    "title": "035 - Viết chương trình để chuyển đổi một tuple thành danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để chuyển đổi một tuple thành danh sách trong Python. Tuple là một kiểu dữ liệu bất biến (immutable), trong khi danh sách (list) là một kiểu dữ liệu có thể thay đổi (mutable). Bạn có thể sử dụng hàm tích hợp `list()` để chuyển đổi một tuple thành danh sách.",
    "hint": "Để chuyển đổi một tuple thành danh sách:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. Sử dụng hàm `list()` để chuyển đổi tuple thành danh sách.\n3. In ra danh sách đã chuyển đổi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (10, 20, 30, 40, 50)\n\n# Chuyển đổi tuple thành danh sách\nmy_list = list(my_tuple)\n\n# In ra danh sách đã chuyển đổi\nprint(\"Danh sách sau khi chuyển đổi từ tuple:\", my_list)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 36,
    "level": "Nhóm 031-040",
    "title": "036 - Viết chương trình để chuyển đổi một danh sách thành tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để chuyển đổi một danh sách (list) thành tuple trong Python. Danh sách là một kiểu dữ liệu có thể thay đổi (mutable), trong khi tuple là một kiểu dữ liệu bất biến (immutable). Bạn có thể sử dụng hàm tích hợp `tuple()` để chuyển đổi một danh sách thành tuple.",
    "hint": "Để chuyển đổi một danh sách thành tuple:\n1. Khởi tạo một danh sách với các phần tử mong muốn.\n2. Sử dụng hàm `tuple()` để chuyển đổi danh sách thành tuple.\n3. In ra tuple đã chuyển đổi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một danh sách\nmy_list = [10, 20, 30, 40, 50]\n\n# Chuyển đổi danh sách thành tuple\nmy_tuple = tuple(my_list)\n\n# In ra tuple đã chuyển đổi\nprint(\"Tuple sau khi chuyển đổi từ danh sách:\", my_tuple)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 37,
    "level": "Nhóm 031-040",
    "title": "037 - Viết chương trình để kiểm tra một phần tử có tồn tại trong tuple không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một phần tử có tồn tại trong tuple hay không. Trong Python, bạn có thể sử dụng toán tử `in` để kiểm tra xem một phần tử có tồn tại trong một tuple.",
    "hint": "Để kiểm tra một phần tử có tồn tại trong tuple hay không:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. Nhập phần tử cần kiểm tra từ người dùng.\n3. Sử dụng toán tử `in` để kiểm tra xem phần tử có tồn tại trong tuple không.\n4. In ra kết quả kiểm tra.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (10, 20, 30, 40, 50)\n\n# In tuple đã tạo\nprint(\"Tuple đã tạo:\", my_tuple)\n\n# Nhập phần tử cần kiểm tra từ người dùng\nelement = input(\"Nhập phần tử cần kiểm tra: \")\n\n# Chuyển đổi phần tử nhập vào từ người dùng thành kiểu dữ liệu tương ứng\ntry:\n    # Cố gắng chuyển đổi phần tử nhập vào thành số nguyên\n    element = int(element)\nexcept ValueError:\n    try:\n        # Nếu không phải số nguyên, cố gắng chuyển đổi thành số thực\n        element = float(element)\n    except ValueError:\n        # Nếu không phải số thực, giữ nguyên dưới dạng chuỗi\n        pass\n\n# Kiểm tra xem phần tử có tồn tại trong tuple không\nif element in my_tuple:\n    print(f\"Phần tử {element} tồn tại trong tuple.\")\nelse:\n    print(f\"Phần tử {element} không tồn tại trong tuple.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 38,
    "level": "Nhóm 031-040",
    "title": "038 - Viết chương trình để đếm số lần xuất hiện của một phần tử trong tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số lần xuất hiện của một phần tử trong một tuple trong Python. Bạn có thể sử dụng phương thức `count()` của tuple để thực hiện việc này.",
    "hint": "Để đếm số lần xuất hiện của một phần tử trong tuple:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. Nhập phần tử cần đếm số lần xuất hiện từ người dùng.\n3. Sử dụng phương thức `count()` để đếm số lần xuất hiện của phần tử trong tuple.\n4. In ra kết quả đếm được.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (10, 20, 30, 20, 40, 50, 20, 60)\n\n# In tuple đã tạo\nprint(\"Tuple đã tạo:\", my_tuple)\n\n# Nhập phần tử cần đếm số lần xuất hiện từ người dùng\nelement = input(\"Nhập phần tử cần đếm số lần xuất hiện: \")\n\n# Chuyển đổi phần tử nhập vào từ người dùng thành kiểu dữ liệu tương ứng\ntry:\n    # Cố gắng chuyển đổi phần tử nhập vào thành số nguyên\n    element = int(element)\nexcept ValueError:\n    try:\n        # Nếu không phải số nguyên, cố gắng chuyển đổi thành số thực\n        element = float(element)\n    except ValueError:\n        # Nếu không phải số thực, giữ nguyên dưới dạng chuỗi\n        pass\n\n# Đếm số lần xuất hiện của phần tử trong tuple\ncount = my_tuple.count(element)\n\n# In ra số lần xuất hiện của phần tử\nprint(f\"Phần tử {element} xuất hiện {count} lần trong tuple.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 39,
    "level": "Nhóm 031-040",
    "title": "039 - Viết chương trình để tìm phần tử lớn nhất trong tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm phần tử lớn nhất trong một tuple trong Python. Bạn có thể sử dụng hàm tích hợp `max()` để tìm phần tử lớn nhất trong một tuple.",
    "hint": "Để tìm phần tử lớn nhất trong một tuple:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. Sử dụng hàm `max()` để tìm phần tử lớn nhất trong tuple.\n3. In ra phần tử lớn nhất.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (10, 20, 30, 40, 50)\n\n# Tìm phần tử lớn nhất trong tuple\nmax_element = max(my_tuple)\n\n# In ra phần tử lớn nhất\nprint(\"Phần tử lớn nhất trong tuple là:\", max_element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 40,
    "level": "Nhóm 031-040",
    "title": "040 - Viết chương trình để tìm phần tử nhỏ nhất trong tuple",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm phần tử nhỏ nhất trong một tuple mà không sử dụng hàm `min()`. Thay vào đó, bạn có thể sử dụng vòng lặp `for` để duyệt qua từng phần tử trong tuple và tìm phần tử nhỏ nhất.",
    "hint": "Để tìm phần tử nhỏ nhất trong một tuple mà không dùng hàm `min()`:\n1. Khởi tạo một tuple với các phần tử mong muốn.\n2. Giả sử phần tử đầu tiên là phần tử nhỏ nhất ban đầu.\n3. Sử dụng vòng lặp `for` để duyệt qua từng phần tử trong tuple.\n4. Trong mỗi lần lặp, so sánh phần tử hiện tại với phần tử nhỏ nhất hiện tại và cập nhật phần tử nhỏ nhất nếu phần tử hiện tại nhỏ hơn.\n5. In ra phần tử nhỏ nhất.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một tuple\nmy_tuple = (10, 20, 30, 40, 5, 50, 3, 25)\n\n# Giả sử phần tử đầu tiên là phần tử nhỏ nhất\nmin_element = my_tuple[0]\n\n# Duyệt qua từng phần tử trong tuple để tìm phần tử nhỏ nhất\nfor element in my_tuple:\n    if element < min_element:\n        min_element = element\n\n# In ra phần tử nhỏ nhất\nprint(\"Phần tử nhỏ nhất trong tuple là:\", min_element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 41,
    "level": "Nhóm 041-050",
    "title": "041 - Viết chương trình để tạo một dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tạo một dictionary (từ điển) trong Python. Dictionary là một cấu trúc dữ liệu cho phép bạn lưu trữ các cặp khóa-giá trị. Mỗi khóa trong dictionary là duy nhất và ánh xạ đến một giá trị cụ thể.",
    "hint": "Để tạo một dictionary trong Python:\n1. Khởi tạo một dictionary rỗng hoặc với các cặp khóa-giá trị ban đầu.\n2. (Tùy chọn) Thêm hoặc cập nhật các cặp khóa-giá trị trong dictionary.\n3. In ra dictionary đã tạo.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary rỗng\nmy_dict = {}\n\n# Thêm các cặp khóa-giá trị vào dictionary\nmy_dict['name'] = 'Alice'\nmy_dict['age'] = 25\nmy_dict['city'] = 'New York'\n\n# In ra dictionary đã tạo\nprint(\"Dictionary đã tạo:\", my_dict)\n\n# Khởi tạo một dictionary với các cặp khóa-giá trị ban đầu\nmy_dict_2 = {\n    'name': 'Bob',\n    'age': 30,\n    'city': 'Los Angeles'\n}\n\n# In ra dictionary đã tạo\nprint(\"Dictionary đã tạo:\", my_dict_2)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 42,
    "level": "Nhóm 041-050",
    "title": "042 - Viết chương trình để truy cập giá trị của một key trong dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để truy cập giá trị của một khóa (key) trong một dictionary. Bạn có thể sử dụng cú pháp `dictionary[key]` hoặc phương thức `get()` để truy cập giá trị tương ứng với khóa trong dictionary.",
    "hint": "Để truy cập giá trị của một khóa trong dictionary:\n1. Khởi tạo một dictionary với các cặp khóa-giá trị.\n2. Nhập khóa cần truy cập từ người dùng.\n3. Kiểm tra xem khóa có tồn tại trong dictionary hay không.\n4. Nếu khóa tồn tại, truy cập và in giá trị tương ứng.\n5. Nếu khóa không tồn tại, thông báo rằng khóa không tồn tại trong dictionary.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp khóa-giá trị\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary đã tạo\nprint(\"Dictionary đã tạo:\", my_dict)\n\n# Nhập khóa cần truy cập từ người dùng\nkey = input(\"Nhập khóa cần truy cập: \")\n\n# Kiểm tra xem khóa có tồn tại trong dictionary hay không\nif key in my_dict:\n    # Truy cập và in giá trị tương ứng với khóa\n    value = my_dict[key]\n    print(f\"Giá trị của khóa '{key}' là: {value}\")\nelse:\n    # Thông báo khóa không tồn tại trong dictionary\n    print(f\"Khóa '{key}' không tồn tại trong dictionary.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 43,
    "level": "Nhóm 041-050",
    "title": "043 - Viết chương trình để thêm một cặp key-value vào dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thêm một cặp key-value (khóa-giá trị) vào một dictionary trong Python. Bạn có thể sử dụng cú pháp `dictionary[key] = value` để thêm hoặc cập nhật một cặp key-value trong dictionary.",
    "hint": "Để thêm một cặp key-value vào dictionary:\n1. Khởi tạo một dictionary với các cặp key-value ban đầu (có thể là rỗng).\n2. Nhập khóa và giá trị từ người dùng.\n3. Thêm cặp key-value vào dictionary.\n4. In ra dictionary sau khi thêm cặp key-value.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp khóa-giá trị ban đầu\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary đã tạo\nprint(\"Dictionary ban đầu:\", my_dict)\n\n# Nhập khóa cần thêm từ người dùng\nnew_key = input(\"Nhập khóa cần thêm: \")\n\n# Nhập giá trị cần thêm từ người dùng\nnew_value = input(\"Nhập giá trị cần thêm: \")\n\n# Thêm cặp key-value vào dictionary\nmy_dict[new_key] = new_value\n\n# In ra dictionary sau khi thêm cặp key-value\nprint(\"Dictionary sau khi thêm cặp key-value:\", my_dict)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 44,
    "level": "Nhóm 041-050",
    "title": "044 - Viết chương trình để xóa một cặp key-value khỏi dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để xóa một cặp key-value khỏi một dictionary trong Python. Bạn có thể sử dụng phương thức `pop()` hoặc từ khóa `del` để xóa một cặp key-value khỏi dictionary.",
    "hint": "Để xóa một cặp key-value khỏi dictionary:\n1. Khởi tạo một dictionary với các cặp key-value ban đầu.\n2. Nhập khóa cần xóa từ người dùng.\n3. Kiểm tra xem khóa có tồn tại trong dictionary hay không.\n4. Nếu khóa tồn tại, xóa cặp key-value tương ứng.\n5. In ra dictionary sau khi xóa cặp key-value.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp key-value ban đầu\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary ban đầu\nprint(\"Dictionary ban đầu:\", my_dict)\n\n# Nhập khóa cần xóa từ người dùng\nkey_to_delete = input(\"Nhập khóa cần xóa: \")\n\n# Kiểm tra xem khóa có tồn tại trong dictionary hay không\nif key_to_delete in my_dict:\n    # Xóa cặp key-value bằng phương thức pop()\n    my_dict.pop(key_to_delete)\n    print(f\"Đã xóa cặp key-value có khóa '{key_to_delete}'.\")\nelse:\n    # Thông báo khóa không tồn tại trong dictionary\n    print(f\"Khóa '{key_to_delete}' không tồn tại trong dictionary.\")\n\n# In ra dictionary sau khi xóa cặp key-value\nprint(\"Dictionary sau khi xóa cặp key-value:\", my_dict)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 45,
    "level": "Nhóm 041-050",
    "title": "045 - Viết chương trình để kiểm tra một key có tồn tại trong dictionary không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một khóa (key) có tồn tại trong một dictionary trong Python hay không. Bạn có thể sử dụng toán tử `in` để kiểm tra sự tồn tại của một khóa trong dictionary.",
    "hint": "Để kiểm tra xem một khóa có tồn tại trong dictionary hay không:\n1. Khởi tạo một dictionary với các cặp key-value ban đầu.\n2. Nhập khóa cần kiểm tra từ người dùng.\n3. Sử dụng toán tử `in` để kiểm tra xem khóa có tồn tại trong dictionary hay không.\n4. In ra thông báo kết quả kiểm tra.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp key-value ban đầu\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary ban đầu\nprint(\"Dictionary ban đầu:\", my_dict)\n\n# Nhập khóa cần kiểm tra từ người dùng\nkey_to_check = input(\"Nhập khóa cần kiểm tra: \")\n\n# Kiểm tra xem khóa có tồn tại trong dictionary hay không\nif key_to_check in my_dict:\n    print(f\"Khóa '{key_to_check}' tồn tại trong dictionary.\")\nelse:\n    print(f\"Khóa '{key_to_check}' không tồn tại trong dictionary.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 46,
    "level": "Nhóm 041-050",
    "title": "046 - Viết chương trình để lấy tất cả các key trong dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy tất cả các key trong một dictionary. Bạn có thể sử dụng phương thức `keys()` của dictionary để lấy danh sách các key.",
    "hint": "Để lấy tất cả các key trong dictionary:\n1. Khởi tạo một dictionary với các cặp key-value ban đầu.\n2. Sử dụng phương thức `keys()` để lấy danh sách các key từ dictionary.\n3. In ra danh sách các key.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp key-value ban đầu\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary ban đầu\nprint(\"Dictionary ban đầu:\", my_dict)\n\n# Lấy tất cả các key trong dictionary\nkeys = my_dict.keys()\n\n# In ra danh sách các key\nprint(\"Các key trong dictionary:\", list(keys))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 47,
    "level": "Nhóm 041-050",
    "title": "047 - Viết chương trình để lấy tất cả các giá trị trong dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy tất cả các giá trị (values) trong một dictionary và chuyển các giá trị đó thành một mảng (array). Bạn có thể sử dụng phương thức `values()` của dictionary để lấy danh sách các giá trị.",
    "hint": "Để lấy tất cả các giá trị trong dictionary và chuyển các giá trị đó thành một mảng:\n1. Khởi tạo một dictionary với các cặp key-value ban đầu.\n2. Sử dụng phương thức `values()` để lấy danh sách các giá trị từ dictionary.\n3. Chuyển đổi danh sách các giá trị thành một mảng (array).\n4. In ra mảng các giá trị.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp key-value ban đầu\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary ban đầu\nprint(\"Dictionary ban đầu:\", my_dict)\n\n# Lấy tất cả các giá trị trong dictionary\nvalues = my_dict.values()\n\n# Chuyển đổi các giá trị thành một array (danh sách trong Python)\nvalues_array = list(values)\n\n# In ra array các giá trị\nprint(\"Array các giá trị trong dictionary:\", values_array)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 48,
    "level": "Nhóm 041-050",
    "title": "048 - Viết chương trình để lấy tất cả các cặp key-value trong dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy tất cả các cặp key-value trong một dictionary. Bạn có thể sử dụng phương thức `items()` của dictionary để lấy danh sách các cặp key-value dưới dạng các tuple (bộ).",
    "hint": "Để lấy tất cả các cặp key-value trong dictionary:\n1. Khởi tạo một dictionary với các cặp key-value ban đầu.\n2. Sử dụng phương thức `items()` để lấy danh sách các cặp key-value từ dictionary.\n3. In ra danh sách các cặp key-value.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp key-value ban đầu\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary ban đầu\nprint(\"Dictionary ban đầu:\", my_dict)\n\n# Lấy tất cả các cặp key-value trong dictionary\nitems = my_dict.items()\n\n# Chuyển đổi các cặp key-value thành danh sách (list)\nitems_list = list(items)\n\n# In ra danh sách các cặp key-value\nprint(\"Danh sách các cặp key-value trong dictionary:\", items_list)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 49,
    "level": "Nhóm 041-050",
    "title": "049 - Viết chương trình để đếm số lượng cặp key-value trong dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số lượng cặp key-value trong một dictionary và liệt kê các cách khác nhau để đếm số lượng này trong Python. Bạn có thể sử dụng nhiều phương pháp để đếm số lượng cặp key-value trong dictionary.",
    "hint": "Để đếm số lượng cặp key-value trong dictionary, bạn có thể sử dụng các phương pháp sau:\n1. Sử dụng hàm `len()` trực tiếp trên dictionary.\n2. Sử dụng phương thức `items()` và hàm `len()`.\n3. Sử dụng vòng lặp `for` để đếm thủ công.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một dictionary với các cặp key-value ban đầu\nmy_dict = {\n    'name': 'Alice',\n    'age': 25,\n    'city': 'New York'\n}\n\n# In dictionary ban đầu\nprint(\"Dictionary ban đầu:\", my_dict)\n\n# Phương pháp 1: Sử dụng hàm len() trực tiếp trên dictionary\ncount1 = len(my_dict)\nprint(\"Số lượng cặp key-value (Phương pháp 1):\", count1)\n\n# Phương pháp 2: Sử dụng phương thức items() và hàm len()\ncount2 = len(my_dict.items())\nprint(\"Số lượng cặp key-value (Phương pháp 2):\", count2)\n\n# Phương pháp 3: Sử dụng vòng lặp for để đếm thủ công\ncount3 = 0\nfor _ in my_dict:\n    count3 += 1\nprint(\"Số lượng cặp key-value (Phương pháp 3):\", count3)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 50,
    "level": "Nhóm 041-050",
    "title": "050 - Viết chương trình để nối hai dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để nối hai dictionary thành một. Bạn có thể sử dụng hai phương pháp:\n\n1. Sử dụng phương thức `update()`.\n2. Sử dụng toán tử `**` để unpack các dictionary và nối chúng lại với nhau.",
    "hint": "Để nối hai dictionary thành một:\n1. Khởi tạo hai dictionary với các cặp key-value ban đầu.\n2. Sử dụng phương thức `update()` để nối hai dictionary.\n3. Sử dụng toán tử `**` để nối hai dictionary.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo hai dictionary với các cặp key-value ban đầu\ndict1 = {\n    'name': 'Alice',\n    'age': 25\n}\n\ndict2 = {\n    'city': 'New York',\n    'country': 'USA'\n}\n\n# In hai dictionary ban đầu\nprint(\"Dictionary 1:\", dict1)\nprint(\"Dictionary 2:\", dict2)\n\n# Phương pháp 1: Sử dụng phương thức update() để nối hai dictionary\ndict3 = dict1.copy()  # Tạo một bản sao của dict1 để không thay đổi dict1 gốc\ndict3.update(dict2)\nprint(\"Kết quả nối dictionary bằng phương thức update():\", dict3)\n\n# Phương pháp 2: Sử dụng toán tử ** để nối hai dictionary\ndict4 = {**dict1, **dict2}\nprint(\"Kết quả nối dictionary bằng toán tử **:\", dict4)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 51,
    "level": "Nhóm 051-060",
    "title": "051 - Viết chương trình để tạo một set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tạo một `set` trong Python bằng cách sử dụng hai cách khác nhau:\n\n1. Sử dụng dấu ngoặc nhọn `{}`.\n2. Sử dụng hàm dựng sẵn `set()`.",
    "hint": "Để tạo một `set`:\n1. Sử dụng dấu ngoặc nhọn `{}` để khởi tạo `set`.\n2. Sử dụng hàm dựng sẵn `set()` để khởi tạo `set`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Phương pháp 1: Sử dụng dấu ngoặc nhọn {} để tạo một set\nset1 = {'apple', 'banana', 'cherry'}\nprint(\"Set tạo bằng dấu ngoặc nhọn {}:\", set1)\n\n# Phương pháp 2: Sử dụng hàm set() để tạo một set\nset2 = set(['apple', 'banana', 'cherry'])\nprint(\"Set tạo bằng hàm set():\", set2)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 52,
    "level": "Nhóm 051-060",
    "title": "052 - Viết chương trình để thêm một phần tử vào set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thêm một phần tử vào `set` trong Python bằng cách sử dụng hai phương pháp:\n\n1. Sử dụng phương thức `add()`.\n2. Sử dụng phương thức `update()`.",
    "hint": "Để thêm một phần tử vào `set`:\n1. Khởi tạo một `set` ban đầu.\n2. Sử dụng phương thức `add()` để thêm một phần tử vào `set`.\n3. Sử dụng phương thức `update()` để thêm một phần tử vào `set`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một set ban đầu\nmy_set = {'apple', 'banana', 'cherry'}\nprint(\"Set ban đầu:\", my_set)\n\n# Phương pháp 1: Sử dụng phương thức add() để thêm một phần tử vào set\nmy_set.add('orange')\nprint(\"Set sau khi thêm 'orange' bằng phương thức add():\", my_set)\n\n# Phương pháp 2: Sử dụng phương thức update() để thêm một phần tử vào set\nmy_set.update(['grape'])  # Phương thức update() nhận vào một iterable, vì vậy phần tử cần được đưa vào một iterable\nprint(\"Set sau khi thêm 'grape' bằng phương thức update():\", my_set)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 53,
    "level": "Nhóm 051-060",
    "title": "053 - Viết chương trình để xóa một phần tử khỏi set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để xóa một phần tử khỏi `set` trong Python bằng cách sử dụng hai phương pháp:\n\n1. Sử dụng phương thức `remove()`.\n2. Sử dụng phương thức `discard()`.",
    "hint": "**Đầu vào**: Một `set` ban đầu và một phần tử cần xóa khỏi `set`.\n**Đầu ra**: `Set` sau khi đã xóa phần tử.\nCác bước thực hiện:\n1. Khởi tạo một `set` ban đầu.\n2. Sử dụng phương thức `remove()` để xóa một phần tử khỏi `set`.\n3. Sử dụng phương thức `discard()` để xóa một phần tử khỏi `set`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một set ban đầu\nmy_set = {'apple', 'banana', 'cherry'}\nprint(\"Set ban đầu:\", my_set)\n\n# Phương pháp 1: Sử dụng phương thức remove() để xóa một phần tử khỏi set\nmy_set.remove('banana')\nprint(\"Set sau khi xóa 'banana' bằng phương thức remove():\", my_set)\n\n# Phương pháp 2: Sử dụng phương thức discard() để xóa một phần tử khỏi set\nmy_set.discard('apple')\nprint(\"Set sau khi xóa 'apple' bằng phương thức discard():\", my_set)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 54,
    "level": "Nhóm 051-060",
    "title": "054 - Viết chương trình để kiểm tra một phần tử có tồn tại trong set không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một phần tử có tồn tại trong `set` hay không. Bạn có thể sử dụng toán tử `in` để kiểm tra sự tồn tại của phần tử trong `set`.",
    "hint": "Để kiểm tra một phần tử có tồn tại trong `set` hay không:\n1. Khởi tạo một `set` ban đầu.\n2. Sử dụng toán tử `in` để kiểm tra sự tồn tại của phần tử trong `set`.\n3. In kết quả kiểm tra.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một set ban đầu\nmy_set = {'apple', 'banana', 'cherry'}\nprint(\"Set ban đầu:\", my_set)\n\n# Kiểm tra sự tồn tại của phần tử trong set\nelement = 'banana'\nif element in my_set:\n    print(f\"Phần tử '{element}' tồn tại trong set.\")\nelse:\n    print(f\"Phần tử '{element}' không tồn tại trong set.\")\n\nelement = 'orange'\nif element in my_set:\n    print(f\"Phần tử '{element}' tồn tại trong set.\")\nelse:\n    print(f\"Phần tử '{element}' không tồn tại trong set.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 55,
    "level": "Nhóm 051-060",
    "title": "055 - Viết chương trình để lấy độ dài của set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy độ dài của `set` trong Python.",
    "hint": "**Đầu vào**: Một `set` ban đầu.\n**Đầu ra**: Độ dài của `set`.\nCác bước thực hiện:\n1. Khởi tạo một `set` ban đầu.\n2. Lấy độ dài của `set` bằng cách sử dụng hàm `len()`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo một set ban đầu\nmy_set = {'apple', 'banana', 'cherry'}\nprint(\"Set ban đầu:\", my_set)\n\n# Lấy độ dài của set\nlength = len(my_set)\nprint(\"Độ dài của set:\", length)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 56,
    "level": "Nhóm 051-060",
    "title": "056 - Viết chương trình để tìm hợp của hai set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm hợp của hai `set` trong Python.",
    "hint": "**Đầu vào**: Hai `set` ban đầu.\n**Đầu ra**: Hợp của hai `set`.\nCác bước thực hiện:\n1. Khởi tạo hai `set` ban đầu.\n2. Tìm hợp của hai `set` bằng cách sử dụng phép toán `|` hoặc hàm `union()`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo hai set ban đầu\nset1 = {'apple', 'banana', 'cherry'}\nset2 = {'banana', 'cherry', 'durian'}\nprint(\"Set 1:\", set1)\nprint(\"Set 2:\", set2)\n\n# Tìm hợp của hai set\nset_union = set1 | set2\nprint(\"Hợp của hai set:\", set_union)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 57,
    "level": "Nhóm 051-060",
    "title": "057 - Viết chương trình để tìm giao của hai set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm giao của hai `set` trong Python.",
    "hint": "**Đầu vào**: Hai `set` ban đầu.\n**Đầu ra**: Giao của hai `set`.\nCác bước thực hiện:\n1. Sử dụng hai `set` đã khởi tạo từ đoạn code trước.\n2. Tìm giao của hai `set` bằng cách sử dụng phép toán `&` hoặc hàm `intersection()`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo hai set ban đầu\nset1 = {'apple', 'banana', 'cherry'}\nset2 = {'banana', 'cherry', 'durian'}\nprint(\"Set 1:\", set1)\nprint(\"Set 2:\", set2)\n\n# Tìm giao của hai set\nset_intersection = set1 & set2\nprint(\"Giao của hai set:\", set_intersection)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 58,
    "level": "Nhóm 051-060",
    "title": "058 - Viết chương trình để tìm phần bù của hai set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm phần bù của hai `set` trong Python. Phần bù của hai `set` A và B (đôi khi còn được gọi là hiệu của hai `set`) là một `set` mới chứa các phần tử chỉ xuất hiện trong `set` A nhưng không xuất hiện trong `set` B.",
    "hint": "**Đầu vào**: Hai `set` ban đầu.\n**Đầu ra**: Phần bù của hai `set`.\nCác bước thực hiện:\n1. Sử dụng hai `set` đã khởi tạo từ đoạn code trước.\n2. Tìm phần bù của hai `set` bằng cách sử dụng phép toán `-` hoặc hàm `difference()`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo hai set ban đầu\nset1 = {'apple', 'banana', 'cherry'}\nset2 = {'banana', 'cherry', 'durian'}\nprint(\"Set 1:\", set1)\nprint(\"Set 2:\", set2)\n\n# Tìm phần bù của hai set\nset_difference = set1 - set2\nprint(\"Phần bù của hai set:\", set_difference)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 59,
    "level": "Nhóm 051-060",
    "title": "059 - Viết chương trình để xóa tất cả các phần tử trong set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để xóa tất cả các phần tử trong một `set` trong Python.",
    "hint": "**Đầu vào**: Một `set` ban đầu.\n**Đầu ra**: `set` sau khi đã xóa tất cả các phần tử.\nCác bước thực hiện:\n1. Khởi tạo một `set`.\n2. Xóa tất cả các phần tử trong `set` bằng cách sử dụng hàm `clear()`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo set\nset1 = {1, 2, 3, 4, 5}\nprint(\"Set ban đầu:\", set1)\n\n# Xóa tất cả các phần tử trong set\nset1.clear()\nprint(\"Set sau khi xóa tất cả các phần tử:\", set1)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 60,
    "level": "Nhóm 051-060",
    "title": "060 - Viết chương trình để chuyển đổi một danh sách thành set",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để chuyển đổi một danh sách (list) thành một tập hợp (set) trong Python.",
    "hint": "**Đầu vào**: Một danh sách (list) ban đầu.\n**Đầu ra**: Một tập hợp (set) sau khi chuyển đổi từ danh sách.\nCác bước thực hiện:\n1. Khởi tạo một danh sách.\n2. Chuyển đổi danh sách thành tập hợp bằng cách sử dụng hàm `set()`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Khởi tạo danh sách\nlist1 = [1, 2, 3, 4, 5]\nprint(\"Danh sách ban đầu:\", list1)\n\n# Chuyển đổi danh sách thành set\nset1 = set(list1)\nprint(\"Set sau khi chuyển đổi từ danh sách:\", set1)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 61,
    "level": "Nhóm 061-070",
    "title": "061 - Viết chương trình để tạo một chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tạo một chuỗi trong Python.",
    "hint": "**Đầu vào**: Không có.\n**Đầu ra**: Một chuỗi.\nCác bước thực hiện:\n1. Tạo một chuỗi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Tạo một chuỗi\nstr1 = \"Hello, World!\"\nprint(str1)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 62,
    "level": "Nhóm 061-070",
    "title": "062 - Viết chương trình để nối hai chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để nối hai chuỗi trong Python.",
    "hint": "**Đầu vào**: Hai chuỗi.\n**Đầu ra**: Một chuỗi sau khi nối.\nCác bước thực hiện:\n1. Tạo hai chuỗi.\n2. Nối hai chuỗi lại với nhau.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Tạo hai chuỗi\nstr1 = \"Hello, \"\nstr2 = \"World!\"\n\n# Nối hai chuỗi\nstr3 = str1 + str2\nprint(str3)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 63,
    "level": "Nhóm 061-070",
    "title": "063 - Viết chương trình để lấy độ dài của chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy độ dài của một chuỗi trong Python.",
    "hint": "**Đầu vào**: Một chuỗi.\n**Đầu ra**: Độ dài của chuỗi.\nCác bước thực hiện:\n1. Tạo một chuỗi.\n2. Lấy độ dài của chuỗi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Tạo một chuỗi\nstr1 = \"Hello, World!\"\n\n# Lấy độ dài của chuỗi\nlength = len(str1)\nprint(length)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 64,
    "level": "Nhóm 061-070",
    "title": "064 - Viết chương trình để chuyển đổi chuỗi thành chữ hoa",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để chuyển đổi một chuỗi thành chữ hoa. Bạn có thể sử dụng phương thức `upper()` của chuỗi trong Python để thực hiện việc này.",
    "hint": "Để chuyển đổi một chuỗi thành chữ hoa:\n1. Nhập vào một chuỗi.\n2. Sử dụng phương thức `upper()` để chuyển đổi chuỗi thành chữ hoa.\n3. In chuỗi sau khi chuyển đổi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Nhập vào một chuỗi\ninput_str = \"hello world\"\nprint(\"Chuỗi ban đầu:\", input_str)\n\n# Chuyển đổi chuỗi thành chữ hoa\nupper_str = input_str.upper()\nprint(\"Chuỗi sau khi chuyển đổi thành chữ hoa:\", upper_str)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 65,
    "level": "Nhóm 061-070",
    "title": "065 - Viết chương trình để chuyển đổi chuỗi thành chữ thường",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để chuyển đổi một chuỗi thành chữ thường trong Python.",
    "hint": "**Đầu vào**: Một chuỗi.\n**Đầu ra**: Chuỗi sau khi chuyển đổi thành chữ thường.\nCác bước thực hiện:\n1. Tạo một chuỗi.\n2. Chuyển đổi chuỗi thành chữ thường.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Tạo một chuỗi\nstr1 = \"Hello, World!\"\n\n# Chuyển đổi chuỗi thành chữ thường\nlowercase_str = str1.lower()\nprint(lowercase_str)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 66,
    "level": "Nhóm 061-070",
    "title": "066 - Viết chương trình để đếm số lần xuất hiện của một ký tự trong chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số lần xuất hiện của một ký tự trong một chuỗi. Bạn có thể sử dụng phương thức `count()` của chuỗi trong Python để thực hiện việc này.",
    "hint": "Để đếm số lần xuất hiện của một ký tự trong một chuỗi:\n1. Nhập vào một chuỗi.\n2. Nhập vào ký tự cần đếm.\n3. Sử dụng phương thức `count()` để đếm số lần xuất hiện của ký tự trong chuỗi.\n4. In kết quả đếm.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Nhập vào một chuỗi\ninput_str = \"hello world\"\nprint(\"Chuỗi ban đầu:\", input_str)\n\n# Nhập vào ký tự cần đếm\nchar_to_count = 'l'\nprint(\"Ký tự cần đếm:\", char_to_count)\n\n# Đếm số lần xuất hiện của ký tự trong chuỗi\ncount = input_str.count(char_to_count)\nprint(f\"Số lần xuất hiện của ký tự '{char_to_count}' trong chuỗi: {count}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 67,
    "level": "Nhóm 061-070",
    "title": "067 - Viết chương trình để kiểm tra một chuỗi có chứa một từ không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một chuỗi có chứa một từ cụ thể không trong Python.",
    "hint": "**Đầu vào**: Một chuỗi và một từ cần kiểm tra.\n**Đầu ra**: `True` nếu chuỗi chứa từ cần kiểm tra, `False` nếu ngược lại.\nCác bước thực hiện:\n1. Tạo một chuỗi và một từ cần kiểm tra.\n2. Kiểm tra xem chuỗi có chứa từ cần kiểm tra không.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Tạo một chuỗi và một từ cần kiểm tra\nstr1 = \"Hello, World!\"\nword = \"World\"\n\n# Kiểm tra xem chuỗi có chứa từ cần kiểm tra không\ncontains_word = word in str1\nprint(contains_word)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 68,
    "level": "Nhóm 061-070",
    "title": "068 - Viết chương trình để thay thế một từ trong chuỗi bằng từ khác",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thay thế một từ trong chuỗi bằng một từ khác. Bạn có thể sử dụng phương thức `replace()` của chuỗi trong Python để thực hiện việc này.",
    "hint": "Để thay thế một từ trong chuỗi bằng một từ khác:\n1. Nhập vào một chuỗi.\n2. Nhập vào từ cần thay thế.\n3. Nhập vào từ thay thế.\n4. Sử dụng phương thức `replace()` để thay thế từ trong chuỗi.\n5. In chuỗi sau khi thay thế.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Nhập vào một chuỗi\ninput_str = \"Hello world, welcome to the world of Python.\"\nprint(\"Chuỗi ban đầu:\", input_str)\n\n# Nhập vào từ cần thay thế\nword_to_replace = \"world\"\nprint(\"Từ cần thay thế:\", word_to_replace)\n\n# Nhập vào từ thay thế\nreplacement_word = \"universe\"\nprint(\"Từ thay thế:\", replacement_word)\n\n# Thay thế từ trong chuỗi\nnew_str = input_str.replace(word_to_replace, replacement_word)\nprint(\"Chuỗi sau khi thay thế:\", new_str)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 69,
    "level": "Nhóm 061-070",
    "title": "069 - Viết chương trình để tách chuỗi thành danh sách các từ",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tách một chuỗi thành danh sách các từ. Bạn có thể sử dụng phương thức `split()` của chuỗi trong Python để thực hiện việc này. Ngoài ra, bạn có thể tách chuỗi theo các dấu phân cách khác nhau như khoảng trắng, dấu phẩy, dấu chấm, v.v.",
    "hint": "Để tách một chuỗi thành danh sách các từ:\n1. Nhập vào một chuỗi.\n2. Sử dụng phương thức `split()` để tách chuỗi thành danh sách các từ dựa trên khoảng trắng.\n3. In danh sách các từ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Nhập vào một chuỗi\ninput_str = \"Hello world, welcome to the world of Python.\"\nprint(\"Chuỗi ban đầu:\", input_str)\n\n# Tách chuỗi thành danh sách các từ bằng khoảng trắng\nwords_list = input_str.split()\nprint(\"Danh sách các từ (tách bằng khoảng trắng):\", words_list)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 70,
    "level": "Nhóm 061-070",
    "title": "070 - Viết chương trình để nối các từ thành một chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để nối các từ trong một danh sách thành một chuỗi duy nhất. Bạn có thể sử dụng phương thức `join()` của chuỗi trong Python để thực hiện việc này.",
    "hint": "Để nối các từ thành một chuỗi:\n1. Nhập vào một danh sách các từ.\n2. Sử dụng phương thức `join()` để nối các từ trong danh sách thành một chuỗi duy nhất, sử dụng một ký tự phân cách (ví dụ: khoảng trắng).\n3. In chuỗi sau khi nối.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Nhập vào một danh sách các từ\nwords_list = [\"Hello\", \"world\", \"welcome\", \"to\", \"Python\"]\nprint(\"Danh sách các từ:\", words_list)\n\n# Nối các từ thành một chuỗi bằng khoảng trắng\njoined_str = ' '.join(words_list)\nprint(\"Chuỗi sau khi nối:\", joined_str)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 71,
    "level": "Nhóm 071-080",
    "title": "071 - Viết chương trình để đọc nội dung của một file văn bản",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đọc nội dung của một file văn bản. Bạn có thể sử dụng hàm `open()` trong Python để mở file và phương thức `read()` để đọc nội dung của file.",
    "hint": "Để đọc nội dung của một file văn bản:\n1. Mở file văn bản bằng hàm `open()` với chế độ đọc ('r').\n2. Sử dụng phương thức `read()` để đọc toàn bộ nội dung của file.\n3. In nội dung vừa đọc được.\n4. Đóng file để giải phóng tài nguyên.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file văn bản\nfile_path = 'example.txt'\n\ntry:\n    # Mở file văn bản với chế độ đọc\n    with open(file_path, 'r') as file:\n        # Đọc toàn bộ nội dung của file\n        content = file.read()\n        # In nội dung của file\n        print(\"Nội dung của file:\")\n        print(content)\nexcept FileNotFoundError:\n    print(f\"Không tìm thấy file: {file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 72,
    "level": "Nhóm 071-080",
    "title": "072 - Viết chương trình để ghi nội dung vào một file văn bản",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để ghi nội dung vào một file văn bản. Bạn có thể sử dụng hàm `open()` trong Python để mở file với chế độ ghi và phương thức `write()` để ghi nội dung vào file.",
    "hint": "Để ghi nội dung vào một file văn bản:\n1. Mở file văn bản bằng hàm `open()` với chế độ ghi ('w').\n2. Sử dụng phương thức `write()` để ghi nội dung vào file.\n3. Đóng file để lưu thay đổi và giải phóng tài nguyên.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file văn bản\nfile_path = 'example_output.txt'\n\n# Nội dung cần ghi vào file\ncontent_to_write = \"Hello, world!\\nWelcome to the world of Python programming.\"\n\ntry:\n    # Mở file văn bản với chế độ ghi\n    with open(file_path, 'w') as file:\n        # Ghi nội dung vào file\n        file.write(content_to_write)\n        # In thông báo ghi thành công\n        print(f\"Nội dung đã được ghi vào file: {file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 73,
    "level": "Nhóm 071-080",
    "title": "073 - Viết chương trình để đếm số dòng trong một file văn bản",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số dòng trong một file văn bản. Bạn có thể sử dụng hàm `open()` trong Python để mở file và đọc từng dòng để đếm số lượng dòng.",
    "hint": "Để đếm số dòng trong một file văn bản:\n1. Mở file văn bản bằng hàm `open()` với chế độ đọc ('r').\n2. Đọc từng dòng của file và đếm số lượng dòng.\n3. In số lượng dòng.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file văn bản\nfile_path = 'example.txt'\n\ntry:\n    # Mở file văn bản với chế độ đọc\n    with open(file_path, 'r') as file:\n        # Đếm số lượng dòng trong file\n        line_count = sum(1 for line in file)\n        # In số lượng dòng\n        print(f\"Số lượng dòng trong file: {line_count}\")\nexcept FileNotFoundError:\n    print(f\"Không tìm thấy file: {file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 74,
    "level": "Nhóm 071-080",
    "title": "074 - Viết chương trình để đếm số từ trong một file văn bản",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số từ trong một file văn bản. Bạn có thể sử dụng hàm `open()` trong Python để mở file và đọc từng dòng, sau đó tách dòng thành các từ và đếm số lượng từ.",
    "hint": "Để đếm số từ trong một file văn bản:\n1. Mở file văn bản bằng hàm `open()` với chế độ đọc ('r').\n2. Đọc từng dòng của file.\n3. Tách từng dòng thành các từ.\n4. Đếm tổng số từ.\n5. In số lượng từ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file văn bản\nfile_path = 'example.txt'\n\ntry:\n    # Mở file văn bản với chế độ đọc\n    with open(file_path, 'r') as file:\n        # Khởi tạo biến đếm số từ\n        word_count = 0\n        # Đọc từng dòng của file\n        for line in file:\n            # Tách dòng thành các từ và đếm số từ\n            words = line.split()\n            word_count += len(words)\n        # In số lượng từ\n        print(f\"Số lượng từ trong file: {word_count}\")\nexcept FileNotFoundError:\n    print(f\"Không tìm thấy file: {file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 75,
    "level": "Nhóm 071-080",
    "title": "075 - Viết chương trình để đếm số ký tự trong một file văn bản",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số ký tự trong một file văn bản, nhưng bỏ qua các ký tự \"khoảng trắng\" và \"xuống dòng\". Bạn có thể sử dụng hàm `open()` trong Python để mở file và đọc toàn bộ nội dung, sau đó lọc bỏ các ký tự không cần thiết và đếm số lượng ký tự còn lại.",
    "hint": "Để đếm số ký tự trong một file văn bản mà bỏ qua các ký tự \"khoảng trắng\" và \"xuống dòng\":\n1. Mở file văn bản bằng hàm `open()` với chế độ đọc ('r').\n2. Đọc toàn bộ nội dung của file.\n3. Lọc bỏ các ký tự \"khoảng trắng\" và \"xuống dòng\".\n4. Đếm tổng số ký tự còn lại.\n5. In số lượng ký tự.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file văn bản\nfile_path = 'example.txt'\n\ntry:\n    # Mở file văn bản với chế độ đọc\n    with open(file_path, 'r') as file:\n        # Đọc toàn bộ nội dung của file\n        content = file.read()\n        # Lọc bỏ các ký tự khoảng trắng và xuống dòng\n        filtered_content = ''.join(c for c in content if c not in (' ', '\\n', '\\t'))\n        # Đếm số lượng ký tự trong nội dung đã lọc\n        char_count = len(filtered_content)\n        # In số lượng ký tự\n        print(f\"Số lượng ký tự trong file (bỏ qua khoảng trắng và xuống dòng): {char_count}\")\nexcept FileNotFoundError:\n    print(f\"Không tìm thấy file: {file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 76,
    "level": "Nhóm 071-080",
    "title": "076 - Viết chương trình để kiểm tra một file có tồn tại không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một file có tồn tại hay không. Bạn có thể sử dụng module `os` trong Python để kiểm tra sự tồn tại của file.",
    "hint": "Để kiểm tra xem một file có tồn tại hay không:\n1. Sử dụng module `os` để kiểm tra sự tồn tại của file.\n2. In ra thông báo cho biết file có tồn tại hay không.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import os\n\n# Đường dẫn đến file cần kiểm tra\nfile_path = 'example.txt'\n\n# Kiểm tra sự tồn tại của file\nif os.path.isfile(file_path):\n    print(f\"File '{file_path}' tồn tại.\")\nelse:\n    print(f\"File '{file_path}' không tồn tại.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 77,
    "level": "Nhóm 071-080",
    "title": "077 - Viết chương trình để xóa một file văn bản",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để xóa một file văn bản. Bạn có thể sử dụng module `os` trong Python để xóa file.",
    "hint": "Để xóa một file văn bản:\n1. Sử dụng module `os` để kiểm tra sự tồn tại của file.\n2. Sử dụng hàm `os.remove()` để xóa file nếu file tồn tại.\n3. In ra thông báo xác nhận rằng file đã được xóa hoặc không tồn tại.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import os\n\n# Đường dẫn đến file cần xóa\nfile_path = 'example.txt'\n\ntry:\n    # Kiểm tra sự tồn tại của file\n    if os.path.isfile(file_path):\n        # Xóa file\n        os.remove(file_path)\n        print(f\"File '{file_path}' đã được xóa.\")\n    else:\n        print(f\"File '{file_path}' không tồn tại.\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 78,
    "level": "Nhóm 071-080",
    "title": "078 - Viết chương trình để đọc file theo từng dòng",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đọc file văn bản theo từng dòng. Bạn có thể sử dụng hàm `open()` trong Python để mở file và phương thức `readline()` hoặc lặp qua file object để đọc từng dòng.",
    "hint": "Để đọc file văn bản theo từng dòng:\n1. Mở file văn bản bằng hàm `open()` với chế độ đọc ('r').\n2. Sử dụng vòng lặp `for` để lặp qua từng dòng trong file object.\n3. In từng dòng ra màn hình.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file văn bản\nfile_path = 'example.txt'\n\ntry:\n    # Mở file văn bản với chế độ đọc\n    with open(file_path, 'r') as file:\n        # Lặp qua từng dòng trong file\n        for line in file:\n            # In từng dòng ra màn hình\n            print(line, end='')\nexcept FileNotFoundError:\n    print(f\"Không tìm thấy file: {file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 79,
    "level": "Nhóm 071-080",
    "title": "079 - Viết chương trình để ghi thêm nội dung vào cuối file",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để ghi thêm nội dung vào cuối file. Bạn có thể sử dụng hàm `open()` trong Python với chế độ `append` ('a') để mở file và phương thức `write()` để ghi nội dung vào file.",
    "hint": "Để ghi thêm nội dung vào cuối file:\n1. Mở file văn bản bằng hàm `open()` với chế độ ghi thêm ('a').\n2. Sử dụng phương thức `write()` để ghi nội dung mới vào cuối file.\n3. Đóng file sau khi ghi xong.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file văn bản\nfile_path = 'example.txt'\n# Nội dung cần ghi thêm\ncontent_to_add = \"\\nThis is the new content added to the file.\"\n\ntry:\n    # Mở file văn bản với chế độ ghi thêm\n    with open(file_path, 'a') as file:\n        # Ghi nội dung mới vào cuối file\n        file.write(content_to_add)\n    print(f\"Nội dung đã được ghi thêm vào file '{file_path}'.\")\nexcept FileNotFoundError:\n    print(f\"Không tìm thấy file: {file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 80,
    "level": "Nhóm 071-080",
    "title": "080 - Viết chương trình để sao chép nội dung của một file sang file khác",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để sao chép nội dung của một file sang một file khác. Bạn có thể sử dụng hàm `open()` trong Python để mở file nguồn để đọc và mở file đích để ghi. Sau đó, bạn đọc nội dung từ file nguồn và ghi nội dung đó vào file đích.",
    "hint": "Để sao chép nội dung của một file sang file khác:\n1. Mở file nguồn bằng hàm `open()` với chế độ đọc ('r').\n2. Mở file đích bằng hàm `open()` với chế độ ghi ('w').\n3. Đọc toàn bộ nội dung từ file nguồn.\n4. Ghi toàn bộ nội dung vào file đích.\n5. Đóng cả hai file sau khi hoàn thành.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Đường dẫn đến file nguồn và file đích\nsource_file_path = 'source.txt'\ndestination_file_path = 'destination.txt'\n\ntry:\n    # Mở file nguồn với chế độ đọc\n    with open(source_file_path, 'r') as source_file:\n        # Đọc toàn bộ nội dung của file nguồn\n        content = source_file.read()\n\n    # Mở file đích với chế độ ghi\n    with open(destination_file_path, 'w') as destination_file:\n        # Ghi toàn bộ nội dung vào file đích\n        destination_file.write(content)\n\n    print(f\"Nội dung đã được sao chép từ '{source_file_path}' sang '{destination_file_path}'.\")\nexcept FileNotFoundError:\n    print(f\"Không tìm thấy file: {source_file_path} hoặc {destination_file_path}\")\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 81,
    "level": "Nhóm 081-090",
    "title": "081 - Viết chương trình để tạo một lớp học sinh",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tạo một lớp `HocSinh`. Lớp này sẽ chứa các thuộc tính và phương thức để mô tả và thao tác với đối tượng học sinh. Các thuộc tính cơ bản của học sinh có thể bao gồm tên, tuổi, điểm trung bình, và các phương thức để hiển thị thông tin học sinh hoặc tính toán các giá trị nào đó.",
    "hint": "1. Định nghĩa lớp `HocSinh` với các thuộc tính cơ bản như tên, tuổi và điểm trung bình.\n2. Viết phương thức khởi tạo `__init__` để khởi tạo các đối tượng học sinh với các thuộc tính đã định nghĩa.\n3. Viết các phương thức để thao tác với đối tượng học sinh, chẳng hạn như hiển thị thông tin học sinh.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HocSinh:\n    def __init__(self, ten, tuoi, diem_tb):\n        \"\"\"Phương thức khởi tạo để thiết lập các thuộc tính của học sinh\"\"\"\n        self.ten = ten\n        self.tuoi = tuoi\n        self.diem_tb = diem_tb\n\n    def hien_thi_thong_tin(self):\n        \"\"\"Phương thức để hiển thị thông tin của học sinh\"\"\"\n        print(f\"Học sinh: {self.ten}\")\n        print(f\"Tuổi: {self.tuoi}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n\n    def xep_loai(self):\n        \"\"\"Phương thức để xếp loại học sinh dựa trên điểm trung bình\"\"\"\n        if self.diem_tb >= 8.5:\n            return \"Giỏi\"\n        elif self.diem_tb >= 6.5:\n            return \"Khá\"\n        elif self.diem_tb >= 5.0:\n            return \"Trung bình\"\n        else:\n            return \"Yếu\"\n\n# Tạo đối tượng học sinh\nhs = HocSinh(\"Nguyễn Văn A\", 16, 8.2)\n\n# Hiển thị thông tin học sinh\nhs.hien_thi_thong_tin()\n\n# Xếp loại học sinh\nprint(f\"Xếp loại: {hs.xep_loai()}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 82,
    "level": "Nhóm 081-090",
    "title": "082 - Viết chương trình để thêm thuộc tính cho lớp học sinh",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thêm thuộc tính mới cho lớp `HocSinh`. Thuộc tính mới này có thể là bất kỳ thông tin bổ sung nào về học sinh, chẳng hạn như địa chỉ, lớp học, hoặc số điện thoại. Chúng ta sẽ thêm thuộc tính \"địa chỉ\" cho lớp `HocSinh` và điều chỉnh các phương thức để hiển thị và xử lý thuộc tính mới này.",
    "hint": "1. Cập nhật lớp `HocSinh` để bao gồm thuộc tính mới (ví dụ: `dia_chi`).\n2. Cập nhật phương thức khởi tạo `__init__` để nhận và khởi tạo giá trị cho thuộc tính mới.\n3. Cập nhật các phương thức hiện có (như `hien_thi_thong_tin`) để hiển thị thông tin của thuộc tính mới.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HocSinh:\n    def __init__(self, ten, tuoi, diem_tb, dia_chi):\n        \"\"\"Phương thức khởi tạo để thiết lập các thuộc tính của học sinh\"\"\"\n        self.ten = ten\n        self.tuoi = tuoi\n        self.diem_tb = diem_tb\n        self.dia_chi = dia_chi # Thêm thuộc tính dia_chi\n\n    def hien_thi_thong_tin(self):\n        \"\"\"Phương thức để hiển thị thông tin của học sinh\"\"\"\n        print(f\"Học sinh: {self.ten}\")\n        print(f\"Tuổi: {self.tuoi}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n        print(f\"Địa chỉ: {self.dia_chi}\") # Hiển thị thuộc tính dia_chi\n\n    def xep_loai(self):\n        \"\"\"Phương thức để xếp loại học sinh dựa trên điểm trung bình\"\"\"\n        if self.diem_tb >= 8.5:\n            return \"Giỏi\"\n        elif self.diem_tb >= 6.5:\n            return \"Khá\"\n        elif self.diem_tb >= 5.0:\n            return \"Trung bình\"\n        else:\n            return \"Yếu\"\n\n# Tạo đối tượng học sinh với thuộc tính địa chỉ\nhs = HocSinh(\"Nguyễn Văn A\", 16, 8.2, \"123 Đường A, Thành phố B\")\n\n# Hiển thị thông tin học sinh\nhs.hien_thi_thong_tin()\n\n# Xếp loại học sinh\nprint(f\"Xếp loại: {hs.xep_loai()}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 83,
    "level": "Nhóm 081-090",
    "title": "083 - Viết chương trình để thêm phương thức cho lớp học sinh",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thêm phương thức mới cho lớp `HocSinh`. Phương thức mới này có thể là bất kỳ chức năng bổ sung nào liên quan đến đối tượng học sinh, chẳng hạn như tính tuổi, thay đổi điểm trung bình, hoặc hiển thị lời chào.",
    "hint": "1. Thêm phương thức mới vào định nghĩa của lớp `HocSinh`.\n2. Cập nhật lớp để sử dụng phương thức mới.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HocSinh:\n    def __init__(self, ten, tuoi, diem_tb, dia_chi):\n        \"\"\"Phương thức khởi tạo để thiết lập các thuộc tính của học sinh\"\"\"\n        self.ten = ten\n        self.tuoi = tuoi\n        self.diem_tb = diem_tb\n        self.dia_chi = dia_chi\n\n    def hien_thi_thong_tin(self):\n        \"\"\"Phương thức để hiển thị thông tin của học sinh\"\"\"\n        print(f\"Học sinh: {self.ten}\")\n        print(f\"Tuổi: {self.tuoi}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n        print(f\"Địa chỉ: {self.dia_chi}\")\n\n    def xep_loai(self):\n        \"\"\"Phương thức để xếp loại học sinh dựa trên điểm trung bình\"\"\"\n        if self.diem_tb >= 8.5:\n            return \"Giỏi\"\n        elif self.diem_tb >= 6.5:\n            return \"Khá\"\n        elif self.diem_tb >= 5.0:\n            return \"Trung bình\"\n        else:\n            return \"Yếu\"\n\n    # Phương thức được thêm mới\n    def cap_nhat_diem(self, diem_moi):\n        \"\"\"Phương thức để cập nhật điểm trung bình của học sinh\"\"\"\n        self.diem_tb = diem_moi\n        print(f\"Điểm trung bình mới của học sinh {self.ten} là: {self.diem_tb}\")\n\n    def loi_chao(self):\n        \"\"\"Phương thức để hiển thị lời chào từ học sinh\"\"\"\n        print(f\"Xin chào! Tôi là {self.ten} và tôi học lớp 12. Rất vui được gặp bạn!\")\n\n# Tạo đối tượng học sinh với thuộc tính địa chỉ\nhs = HocSinh(\"Nguyễn Văn A\", 16, 8.2, \"123 Đường A, Thành phố B\")\n\n# Hiển thị thông tin học sinh\nhs.hien_thi_thong_tin()\n\n# Xếp loại học sinh\nprint(f\"Xếp loại: {hs.xep_loai()}\")\n\n# Cập nhật điểm trung bình và hiển thị thông tin\nhs.cap_nhat_diem(9.0)\n\n# Hiển thị lời chào từ học sinh\nhs.loi_chao()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 84,
    "level": "Nhóm 081-090",
    "title": "084 - Viết chương trình để tạo đối tượng từ lớp học sinh",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tạo đối tượng từ lớp `HocSinh` và tạo một danh sách các đối tượng từ lớp `HocSinh`. Điều này sẽ giúp quản lý thông tin của nhiều học sinh cùng lúc.",
    "hint": "1. Định nghĩa lớp `HocSinh` với các thuộc tính và phương thức cần thiết.\n2. Tạo đối tượng từ lớp `HocSinh`.\n3. Tạo danh sách các đối tượng từ lớp `HocSinh`.\n4. Hiển thị thông tin của từng đối tượng trong danh sách.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HocSinh:\n    def __init__(self, ten, tuoi, diem_tb, dia_chi):\n        \"\"\"Phương thức khởi tạo để thiết lập các thuộc tính của học sinh\"\"\"\n        self.ten = ten\n        self.tuoi = tuoi\n        self.diem_tb = diem_tb\n        self.dia_chi = dia_chi\n\n    def hien_thi_thong_tin(self):\n        \"\"\"Phương thức để hiển thị thông tin của học sinh\"\"\"\n        print(f\"Học sinh: {self.ten}\")\n        print(f\"Tuổi: {self.tuoi}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n        print(f\"Địa chỉ: {self.dia_chi}\")\n\n    def xep_loai(self):\n        \"\"\"Phương thức để xếp loại học sinh dựa trên điểm trung bình\"\"\"\n        if self.diem_tb >= 8.5:\n            return \"Giỏi\"\n        elif self.diem_tb >= 6.5:\n            return \"Khá\"\n        elif self.diem_tb >= 5.0:\n            return \"Trung bình\"\n        else:\n            return \"Yếu\"\n\n# Tạo đối tượng học sinh\nhs1 = HocSinh(\"Nguyễn Văn A\", 16, 8.2, \"123 Đường A, Thành phố B\")\nhs2 = HocSinh(\"Trần Thị B\", 15, 7.5, \"456 Đường B, Thành phố C\")\nhs3 = HocSinh(\"Lê Văn C\", 17, 9.0, \"789 Đường C, Thành phố D\")\n\n# Tạo danh sách các đối tượng học sinh\ndanh_sach_hoc_sinh = [hs1, hs2, hs3]\n\n# Hiển thị thông tin của từng học sinh trong danh sách\nfor hoc_sinh in danh_sach_hoc_sinh:\n    hoc_sinh.hien_thi_thong_tin()\n    print(f\"Xếp loại: {hoc_sinh.xep_loai()}\")\n    print(\"-----\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 85,
    "level": "Nhóm 081-090",
    "title": "085 - Viết chương trình để truy cập thuộc tính của đối tượng",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để truy cập và thay đổi giá trị của các thuộc tính của một đối tượng. Cả các thuộc tính `public` (công khai) và `private` (riêng tư) đều cần được xử lý.",
    "hint": "1. Định nghĩa lớp `HocSinh` với các thuộc tính `public` và `private`.\n2. Tạo đối tượng từ lớp `HocSinh`.\n3. Truy cập và thay đổi giá trị các thuộc tính `public`.\n4. Truy cập và thay đổi giá trị các thuộc tính `private` thông qua các phương thức getter và setter.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HocSinh:\n    def __init__(self, ten, tuoi, diem_tb, dia_chi):\n        \"\"\"Phương thức khởi tạo để thiết lập các thuộc tính của học sinh\"\"\"\n        self.ten = ten  # Thuộc tính public\n        self._tuoi = tuoi  # Thuộc tính private\n        self.diem_tb = diem_tb  # Thuộc tính public\n        self.__dia_chi = dia_chi  # Thuộc tính private (name mangling)\n\n    def hien_thi_thong_tin(self):\n        \"\"\"Phương thức để hiển thị thông tin của học sinh\"\"\"\n        print(f\"Học sinh: {self.ten}\")\n        print(f\"Tuổi: {self._tuoi}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n        print(f\"Địa chỉ: {self.__dia_chi}\")\n\n    def xep_loai(self):\n        \"\"\"Phương thức để xếp loại học sinh dựa trên điểm trung bình\"\"\"\n        if self.diem_tb >= 8.5:\n            return \"Giỏi\"\n        elif self.diem_tb >= 6.5:\n            return \"Khá\"\n        elif self.diem_tb >= 5.0:\n            return \"Trung bình\"\n        else:\n            return \"Yếu\"\n\n    # Getter cho thuộc tính private _tuoi\n    @property\n    def tuoi(self):\n        return self._tuoi\n\n    # Setter cho thuộc tính private _tuoi\n    @tuoi.setter\n    def tuoi(self, tuoi_moi):\n        if tuoi_moi > 0:\n            self._tuoi = tuoi_moi\n        else:\n            print(\"Tuổi không hợp lệ!\")\n\n    # Getter cho thuộc tính private __dia_chi\n    def get_dia_chi(self):\n        return self.__dia_chi\n\n    # Setter cho thuộc tính private __dia_chi\n    def set_dia_chi(self, dia_chi_moi):\n        self.__dia_chi = dia_chi_moi\n\n# Tạo đối tượng học sinh\nhs = HocSinh(\"Nguyễn Văn A\", 16, 8.2, \"123 Đường A, Thành phố B\")\n\n# Truy cập và thay đổi giá trị các thuộc tính public\nprint(f\"Trước khi thay đổi: Tên - {hs.ten}, Điểm trung bình - {hs.diem_tb}\")\nhs.ten = \"Trần Thị B\"\nhs.diem_tb = 9.0\nprint(f\"Sau khi thay đổi: Tên - {hs.ten}, Điểm trung bình - {hs.diem_tb}\")\n\n# Truy cập và thay đổi giá trị các thuộc tính private qua getter và setter\nprint(f\"Trước khi thay đổi: Tuổi - {hs.tuoi}, Địa chỉ - {hs.get_dia_chi()}\")\nhs.tuoi = 17\nhs.set_dia_chi(\"456 Đường B, Thành phố C\")\nprint(f\"Sau khi thay đổi: Tuổi - {hs.tuoi}, Địa chỉ - {hs.get_dia_chi()}\")\n\n# Hiển thị thông tin học sinh\nhs.hien_thi_thong_tin()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 86,
    "level": "Nhóm 081-090",
    "title": "086 - Viết chương trình để gọi phương thức của đối tượng",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để gọi phương thức của đối tượng. Bạn sẽ gọi cả phương thức `public` (công khai) và phương thức `private` (riêng tư).",
    "hint": "1. Định nghĩa lớp `HocSinh` với các phương thức `public` và `private`.\n2. Tạo đối tượng từ lớp `HocSinh`.\n3. Gọi phương thức `public` của đối tượng.\n4. Gọi phương thức `private` của đối tượng thông qua phương thức `public`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HocSinh:\n    def __init__(self, ten, tuoi, diem_tb, dia_chi):\n        \"\"\"Phương thức khởi tạo để thiết lập các thuộc tính của học sinh\"\"\"\n        self.ten = ten\n        self.tuoi = tuoi\n        self.diem_tb = diem_tb\n        self.dia_chi = dia_chi\n\n    def hien_thi_thong_tin(self):\n        \"\"\"Phương thức public để hiển thị thông tin của học sinh\"\"\"\n        print(f\"Học sinh: {self.ten}\")\n        print(f\"Tuổi: {self.tuoi}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n        print(f\"Địa chỉ: {self.dia_chi}\")\n        self.__xep_loai()  # Gọi phương thức private từ phương thức public\n\n    def xep_loai(self):\n        \"\"\"Phương thức public để xếp loại học sinh dựa trên điểm trung bình\"\"\"\n        if self.diem_tb >= 8.5:\n            return \"Giỏi\"\n        elif self.diem_tb >= 6.5:\n            return \"Khá\"\n        elif self.diem_tb >= 5.0:\n            return \"Trung bình\"\n        else:\n            return \"Yếu\"\n\n    def __xep_loai(self):\n        \"\"\"Phương thức private để xếp loại học sinh dựa trên điểm trung bình\"\"\"\n        loai = self.xep_loai()\n        print(f\"Xếp loại: {loai}\")\n\n# Tạo đối tượng học sinh\nhs = HocSinh(\"Nguyễn Văn A\", 16, 8.2, \"123 Đường A, Thành phố B\")\n\n# Gọi phương thức public của đối tượng\nhs.hien_thi_thong_tin()\n\n# Gọi phương thức private thông qua phương thức public\n# Note: Không thể gọi phương thức private trực tiếp từ bên ngoài\n# hs.__xep_loai()  # Sẽ gây lỗi AttributeError",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 87,
    "level": "Nhóm 081-090",
    "title": "087 - Viết chương trình để kế thừa từ một lớp cơ bản",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kế thừa từ một lớp cơ bản. Chương trình cần tạo một lớp cơ sở và một lớp dẫn xuất (lớp con) kế thừa từ lớp cơ sở đó.",
    "hint": "1. Định nghĩa lớp cơ bản `Nguoi`.\n2. Định nghĩa lớp con `HocSinh` kế thừa từ lớp `Nguoi`.\n3. Thêm các thuộc tính và phương thức riêng cho lớp `HocSinh`.\n4. Tạo đối tượng từ lớp `HocSinh` và gọi các phương thức từ cả lớp cơ sở và lớp con.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa lớp cơ bản Nguoi\nclass Nguoi:\n    def __init__(self, ten, tuoi):\n        self.ten = ten\n        self.tuoi = tuoi\n\n    def hien_thi_thong_tin(self):\n        print(f\"Tên: {self.ten}\")\n        print(f\"Tuổi: {self.tuoi}\")\n\n# Định nghĩa lớp HocSinh kế thừa từ lớp Nguoi\nclass HocSinh(Nguoi):\n    def __init__(self, ten, tuoi, lop, diem_tb):\n        super().__init__(ten, tuoi)\n        self.lop = lop\n        self.diem_tb = diem_tb\n\n    def hien_thi_thong_tin(self):\n        super().hien_thi_thong_tin()\n        print(f\"Lớp: {self.lop}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n\n    def xep_loai(self):\n        if self.diem_tb >= 8.5:\n            return \"Giỏi\"\n        elif self.diem_tb >= 6.5:\n            return \"Khá\"\n        elif self.diem_tb >= 5.0:\n            return \"Trung bình\"\n        else:\n            return \"Yếu\"\n\n# Tạo đối tượng từ lớp HocSinh\nhs = HocSinh(\"Nguyễn Văn A\", 16, \"10A1\", 8.2)\n\n# Gọi các phương thức\nhs.hien_thi_thong_tin()\nprint(f\"Xếp loại: {hs.xep_loai()}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 88,
    "level": "Nhóm 081-090",
    "title": "088 - Viết chương trình để ghi đè phương thức của lớp cha",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để ghi đè phương thức của lớp cha trong lớp con và sử dụng phương thức của lớp cha trong lớp con.",
    "hint": "1. Định nghĩa lớp cơ bản `Nguoi` với phương thức `hien_thi_thong_tin`.\n2. Định nghĩa lớp con `HocSinh` kế thừa từ lớp `Nguoi`.\n3. Ghi đè phương thức `hien_thi_thong_tin` trong lớp `HocSinh` và sử dụng phương thức của lớp cha thông qua từ khóa `super()`.\n4. Tạo đối tượng từ lớp `HocSinh` và gọi phương thức `hien_thi_thong_tin`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa lớp cơ bản Nguoi\nclass Nguoi:\n    def __init__(self, ten, tuoi):\n        self.ten = ten\n        self.tuoi = tuoi\n\n    def hien_thi_thong_tin(self):\n        print(f\"Tên: {self.ten}\")\n        print(f\"Tuổi: {self.tuoi}\")\n\n# Định nghĩa lớp HocSinh kế thừa từ lớp Nguoi\nclass HocSinh(Nguoi):\n    def __init__(self, ten, tuoi, lop, diem_tb):\n        super().__init__(ten, tuoi)\n        self.lop = lop\n        self.diem_tb = diem_tb\n\n    def hien_thi_thong_tin(self):\n        # Sử dụng phương thức của lớp cha để hiển thị tên và tuổi\n        super().hien_thi_thong_tin()\n        # Thêm thông tin về lớp và điểm trung bình\n        print(f\"Lớp: {self.lop}\")\n        print(f\"Điểm trung bình: {self.diem_tb}\")\n\n# Tạo đối tượng từ lớp HocSinh\nhs = HocSinh(\"Nguyễn Văn A\", 16, \"10A1\", 8.2)\n\n# Gọi phương thức hien_thi_thong_tin của đối tượng HocSinh\nhs.hien_thi_thong_tin()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 89,
    "level": "Nhóm 081-090",
    "title": "089 - Viết chương trình để sử dụng trừu tượng trong Python",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng trừu tượng. Trong lập trình hướng đối tượng, trừu tượng là một cơ chế cho phép chúng ta tạo ra các lớp và phương thức mà không cần cung cấp cụ thể hành vi hoặc giá trị.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra âm thanh của các loài động vật khác nhau.\n- **Các bước thực hiện**:\n  1. Tạo một lớp trừu tượng `Animal` với một phương thức trừu tượng `sound`.\n  2. Tạo các lớp con `Dog` và `Cat` kế thừa từ `Animal` và triển khai phương thức `sound`.\n  3. Tạo các đối tượng từ các lớp `Dog` và `Cat` và in ra âm thanh của chúng.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from abc import ABC, abstractmethod\n\n# Lớp cơ sở Animal với phương thức trừu tượng sound\nclass Animal(ABC):\n    @abstractmethod\n    def sound(self):\n        pass\n\n# Lớp Dog kế thừa từ lớp Animal, ghi đè phương thức sound\nclass Dog(Animal):\n    def sound(self):\n        return \"Woof!\"\n\n# Lớp Cat kế thừa từ lớp Animal, ghi đè phương thức sound\nclass Cat(Animal):\n    def sound(self):\n        return \"Meow!\"\n\n# Tạo đối tượng từ lớp Dog và Cat\ndog = Dog()\ncat = Cat()\n\n# Gọi phương thức sound của đối tượng Dog và Cat\nprint(dog.sound())\nprint(cat.sound())",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 90,
    "level": "Nhóm 081-090",
    "title": "090 - Viết chương trình để sử dụng đa hình trong Python",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng đa hình. Trong lập trình hướng đối tượng, đa hình là một cơ chế cho phép chúng ta sử dụng một phương thức ở nhiều hình thức khác nhau.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra âm thanh của các loài động vật khác nhau.\n- **Các bước thực hiện**:\n  1. Tạo một lớp `Animal` với một phương thức `sound`.\n  2. Tạo các lớp con `Dog` và `Cat` kế thừa từ `Animal` và ghi đè phương thức `sound`.\n  3. Tạo các đối tượng từ các lớp `Dog` và `Cat` và in ra âm thanh của chúng.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class Animal:\n    def sound(self):\n        return \"Animal makes a sound\"\n\nclass Dog(Animal):\n    def sound(self):\n        return \"Woof!\"\n\nclass Cat(Animal):\n    def sound(self):\n        return \"Meow!\"\n\nanimals = [Dog(), Cat()]\n\nfor animal in animals:\n    print(animal.sound())",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 91,
    "level": "Nhóm 091-100",
    "title": "091 - Viết chương trình để bắt lỗi chia cho 0",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt lỗi chia cho 0. Trong Python, khi chia một số cho 0, chương trình sẽ báo lỗi `ZeroDivisionError`.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi hoặc kết quả của phép chia.\n- **Các bước thực hiện**:\n  1. Thực hiện phép chia trong một khối `try`.\n  2. Bắt lỗi `ZeroDivisionError` trong khối `except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    result = \"Error: Division by zero is not allowed!\"\n\nprint(result)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 92,
    "level": "Nhóm 091-100",
    "title": "092 - Viết chương trình để bắt lỗi khi truy cập chỉ mục không tồn tại trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt lỗi khi truy cập vào một chỉ mục không tồn tại trong danh sách. Trong Python, khi truy cập vào một chỉ mục không tồn tại trong danh sách, chương trình sẽ báo lỗi `IndexError`.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi hoặc giá trị tại chỉ mục được truy cập.\n- **Các bước thực hiện**:\n  1. Thực hiện truy cập chỉ mục trong một khối `try`.\n  2. Bắt lỗi `IndexError` trong khối `except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "try:\n    my_list = [1, 2, 3]\n    value = my_list[5]\nexcept IndexError:\n    value = \"Error: Index out of range!\"\n\nprint(value)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 93,
    "level": "Nhóm 091-100",
    "title": "093 - Viết chương trình để bắt lỗi khi truy cập key không tồn tại trong dictionary",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt lỗi khi truy cập vào một key không tồn tại trong dictionary. Trong Python, khi truy cập vào một key không tồn tại trong dictionary, chương trình sẽ báo lỗi `KeyError`.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi hoặc giá trị tại key được truy cập.\n- **Các bước thực hiện**:\n  1. Thực hiện truy cập key trong một khối `try`.\n  2. Bắt lỗi `KeyError` trong khối `except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "try:\n    my_dict = {'name': 'John', 'age': 30}\n    value = my_dict['address']\nexcept KeyError:\n    value = \"Error: Key not found in dictionary!\"\n\nprint(value)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 94,
    "level": "Nhóm 091-100",
    "title": "094 - Viết chương trình để bắt lỗi khi chuyển đổi kiểu dữ liệu không hợp lệ",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt lỗi khi thực hiện chuyển đổi kiểu dữ liệu không hợp lệ. Trong Python, khi thực hiện chuyển đổi kiểu dữ liệu không hợp lệ, chương trình sẽ báo lỗi `ValueError`.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi hoặc giá trị sau khi chuyển đổi kiểu dữ liệu.\n- **Các bước thực hiện**:\n  1. Thực hiện chuyển đổi kiểu dữ liệu trong một khối `try`.\n  2. Bắt lỗi `ValueError` trong khối `except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "try:\n    value = int('abc')\nexcept ValueError:\n    value = \"Error: Invalid type conversion!\"\n\nprint(value)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 95,
    "level": "Nhóm 091-100",
    "title": "095 - Viết chương trình để bắt lỗi khi đọc file không tồn tại",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt lỗi khi thực hiện việc đọc một file không tồn tại. Trong Python, khi thực hiện việc đọc một file không tồn tại, chương trình sẽ báo lỗi `FileNotFoundError`.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi hoặc nội dung của file.\n- **Các bước thực hiện**:\n  1. Thực hiện việc đọc file trong một khối `try`.\n  2. Bắt lỗi `FileNotFoundError` trong khối `except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def read_file(file_path):\n    try:\n        with open(file_path, 'r') as file:\n            content = file.read()\n    except FileNotFoundError:\n        content = \"Error: File not found!\"\n\n    return content\n\nprint(read_file('non_existent_file.txt'))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 96,
    "level": "Nhóm 091-100",
    "title": "096 - Viết chương trình để tự định nghĩa ngoại lệ",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tự định nghĩa một ngoại lệ. Trong Python, bạn có thể tạo một lớp mới để định nghĩa một ngoại lệ tùy chỉnh.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi tùy chỉnh.\n- **Các bước thực hiện**:\n  1. Định nghĩa một lớp ngoại lệ tùy chỉnh.\n  2. Thực hiện một hành động có thể gây ra ngoại lệ trong một khối `try`.\n  3. Bắt ngoại lệ tùy chỉnh trong khối `except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class CustomException(Exception):\n    pass\n\ndef raise_custom_exception():\n    try:\n        raise CustomException(\"This is a custom exception!\")\n    except CustomException as e:\n        print(e)\n\nraise_custom_exception()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 97,
    "level": "Nhóm 091-100",
    "title": "097 - Viết chương trình để sử dụng khối lệnh try-except-finally",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để sử dụng khối lệnh `try`-`except`-`finally`. Trong Python, khối `try`-`except`-`finally` được sử dụng để bắt và xử lý các ngoại lệ, cũng như đảm bảo thực hiện một số hành động, bất kể có ngoại lệ xảy ra hay không.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi (nếu có) và một thông báo từ khối `finally`.\n- **Các bước thực hiện**:\n  1. Thực hiện một hành động có thể gây ra ngoại lệ trong khối `try`.\n  2. Bắt và xử lý ngoại lệ trong khối `except`.\n  3. Thực hiện một hành động trong khối `finally`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def try_except_finally():\n    try:\n        print(\"Trying to divide by zero...\")\n        result = 10 / 0\n    except ZeroDivisionError as e:\n        print(\"Caught an exception:\", e)\n    finally:\n        print(\"This is the finally block.\")\n\ntry_except_finally()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 98,
    "level": "Nhóm 091-100",
    "title": "098 - Viết chương trình để bắt nhiều lỗi cùng lúc",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt nhiều lỗi cùng lúc. Trong Python, bạn có thể sử dụng nhiều khối `except` để bắt và xử lý nhiều loại ngoại lệ khác nhau.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi tương ứng với ngoại lệ được bắt.\n- **Các bước thực hiện**:\n  1. Thực hiện một hành động có thể gây ra ngoại lệ trong khối `try`.\n  2. Bắt và xử lý ngoại lệ trong các khối `except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def catch_multiple_exceptions(x, y):\n    try:\n        result = x / y\n        print(result)\n    except ZeroDivisionError as e:\n        print(\"Caught an exception:\", e)\n    except TypeError as e:\n        print(\"Caught an exception:\", e)\n\ncatch_multiple_exceptions(10, 0)\ncatch_multiple_exceptions(10, \"zero\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 99,
    "level": "Nhóm 091-100",
    "title": "099 - Viết chương trình để bắt lỗi và tiếp tục thực hiện các lệnh khác",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt lỗi và sau đó tiếp tục thực hiện các lệnh khác. Trong Python, sau khi bắt và xử lý một ngoại lệ, chương trình sẽ tiếp tục thực hiện các lệnh tiếp theo nằm ngoài khối `try`/`except`.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ in ra thông báo lỗi (nếu có) và một thông báo từ lệnh sau khối `try`/`except`.\n- **Các bước thực hiện**:\n  1. Thực hiện một hành động có thể gây ra ngoại lệ trong khối `try`.\n  2. Bắt và xử lý ngoại lệ trong khối `except`.\n  3. Thực hiện một hành động sau khối `try`/`except`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def catch_error_and_continue():\n    try:\n        print(\"Trying to divide by zero...\")\n        result = 10 / 0\n    except ZeroDivisionError as e:\n        print(\"Caught an exception:\", e)\n\n    print(\"This is a statement after the try/except block.\")\n\ncatch_error_and_continue()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 100,
    "level": "Nhóm 091-100",
    "title": "100 - Viết chương trình để bắt lỗi và ném lỗi cho hàm khác để ghi log lỗi vào file",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để bắt nhiều lỗi và sau đó ném lỗi cho một hàm khác để ghi log lỗi vào file. Trong Python, bạn có thể sử dụng từ khóa `raise` để ném một ngoại lệ, và sau đó bắt ngoại lệ đó ở một nơi khác để xử lý.",
    "hint": "- **Đầu vào**: Không có đầu vào cụ thể cho chương trình.\n- **Đầu ra**: Chương trình sẽ ghi log lỗi vào file nếu có ngoại lệ xảy ra.\n- **Các bước thực hiện**:\n  1. Thực hiện một hành động có thể gây ra ngoại lệ và ném ngoại lệ nếu cần.\n  2. Bắt ngoại lệ và ghi log lỗi vào file.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def throw_error():\n    try:\n        result = 10 / 0\n    except ZeroDivisionError as e:\n        raise e\n    except TypeError as e:\n        raise e\n\ndef log_error():\n    try:\n        throw_error()\n    except Exception as e:\n        with open('error.txt', 'a') as f:\n            f.write(str(e) + '\\n')\n\nlog_error()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 101,
    "level": "Nhóm 101-110",
    "title": "101 - Viết chương trình để đếm số từ trong một chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số từ trong một chuỗi. Một từ được định nghĩa là một chuỗi ký tự không phải là khoảng trắng, phân tách bởi các khoảng trắng.",
    "hint": "1. Nhập chuỗi từ người dùng hoặc định nghĩa một chuỗi có sẵn.\n2. Tách chuỗi thành danh sách các từ sử dụng phương thức `split()`.\n3. Đếm số lượng từ trong danh sách.\n4. In ra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def dem_so_tu(chuoi):\n    \"\"\"\n    Hàm này nhận vào một chuỗi và trả về số từ trong chuỗi đó.\n    \"\"\"\n    # Tách chuỗi thành danh sách các từ\n    danh_sach_tu = chuoi.split()\n\n    # Đếm số từ trong danh sách\n    so_tu = len(danh_sach_tu)\n\n    return so_tu\n\n# Nhập chuỗi từ người dùng\nchuoi = input(\"Nhập một chuỗi: \")\n\n# Gọi hàm và in kết quả\nso_tu = dem_so_tu(chuoi)\nprint(f\"Số từ trong chuỗi là: {so_tu}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 102,
    "level": "Nhóm 101-110",
    "title": "102 - Viết chương trình để đếm số ký tự trong một chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số ký tự trong một chuỗi. Bạn có thể sử dụng nhiều cách khác nhau để đạt được mục tiêu này.",
    "hint": "1. **Cách 1: Sử dụng hàm `len()`**:\n   - Sử dụng hàm `len()` để đếm số ký tự trong chuỗi.\n2. **Cách 2: Duyệt qua từng ký tự và đếm**:\n   - Sử dụng vòng lặp để duyệt qua từng ký tự trong chuỗi và tăng biến đếm lên.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def dem_so_ky_tu_1(chuoi):\n    \"\"\"\n    Hàm này sử dụng hàm len() để đếm số ký tự trong chuỗi.\n    \"\"\"\n    return len(chuoi)\n\n# Nhập chuỗi từ người dùng\nchuoi = input(\"Nhập một chuỗi: \")\n\n# Gọi hàm và in kết quả\nso_ky_tu = dem_so_ky_tu_1(chuoi)\nprint(f\"Số ký tự trong chuỗi (cách 1) là: {so_ky_tu}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 103,
    "level": "Nhóm 101-110",
    "title": "103 - Viết chương trình để đếm số câu trong một đoạn văn",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để đếm số câu trong một đoạn văn. Một câu thường kết thúc bằng dấu chấm (`.`), dấu chấm hỏi (`?`), hoặc dấu chấm than (`!`).",
    "hint": "1. Nhập đoạn văn từ người dùng hoặc định nghĩa một đoạn văn có sẵn.\n2. Sử dụng các ký tự dấu câu để tách đoạn văn thành các câu.\n3. Đếm số lượng các câu đã tách ra.\n4. In ra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import re\n\ndef dem_so_cau_1(doan_van):\n    \"\"\"\n    Hàm này sử dụng regex để tách đoạn văn thành các câu và đếm số câu.\n    \"\"\"\n    # Sử dụng regex để tách đoạn văn thành các câu\n    cau = re.split(r'[.?!]', doan_van)\n    # Loại bỏ các phần tử rỗng\n    cau = [c for c in cau if c.strip()]\n    return len(cau)\n\n# Nhập đoạn văn từ người dùng\ndoan_van = input(\"Nhập một đoạn văn: \")\n\n# Gọi hàm và in kết quả\nso_cau = dem_so_cau_1(doan_van)\nprint(f\"Số câu trong đoạn văn (cách 1) là: {so_cau}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 104,
    "level": "Nhóm 101-110",
    "title": "104 - Viết chương trình để tìm tất cả các từ dài nhất trong một chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm tất cả các từ dài nhất trong một chuỗi. Nội dung chuỗi được lấy từ một file văn bản (.txt).",
    "hint": "1. Đọc nội dung từ file văn bản.\n2. Tách chuỗi thành danh sách các từ.\n3. Tìm độ dài của từ dài nhất.\n4. Tìm tất cả các từ có độ dài bằng độ dài của từ dài nhất.\n5. In ra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def doc_file(file_name):\n    \"\"\"\n    Hàm để đọc nội dung từ một file văn bản.\n    \"\"\"\n    with open(file_name, 'r', encoding='utf-8') as file:\n        noi_dung = file.read()\n    return noi_dung\n\ndef tim_tu_dai_nhat(file_name):\n    \"\"\"\n    Hàm để tìm tất cả các từ dài nhất trong một file văn bản.\n    \"\"\"\n    noi_dung = doc_file(file_name)\n\n    # Tách chuỗi thành danh sách các từ\n    danh_sach_tu = noi_dung.split()\n\n    # Tìm độ dài của từ dài nhất\n    do_dai_max = 0\n    for tu in danh_sach_tu:\n        if len(tu) > do_dai_max:\n            do_dai_max = len(tu)\n\n    # Tìm tất cả các từ có độ dài bằng độ dài của từ dài nhất\n    tu_dai_nhat = [tu for tu in danh_sach_tu if len(tu) == do_dai_max]\n\n    return tu_dai_nhat\n\n# Đường dẫn tới file văn bản\nfile_name = 'example.txt'\n\n# Gọi hàm và in kết quả\ntu_dai_nhat = tim_tu_dai_nhat(file_name)\nprint(f\"Từ dài nhất trong file là: {tu_dai_nhat}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 105,
    "level": "Nhóm 101-110",
    "title": "105 - Viết chương trình để tìm từ xuất hiện nhiều nhất trong một chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm từ xuất hiện nhiều nhất trong một chuỗi. Nội dung chuỗi được lấy từ một file văn bản (.txt).",
    "hint": "1. Đọc nội dung từ file văn bản.\n2. Tách chuỗi thành danh sách các từ.\n3. Sử dụng từ điển để đếm số lần xuất hiện của từng từ.\n4. Tìm từ xuất hiện nhiều nhất.\n5. In ra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def doc_file(file_name):\n    \"\"\"\n    Hàm để đọc nội dung từ một file văn bản.\n    \"\"\"\n    with open(file_name, 'r', encoding='utf-8') as file:\n        noi_dung = file.read()\n    return noi_dung\n\ndef tim_tu_xuat_hien_nhieu_nhat(file_name):\n    \"\"\"\n    Hàm để tìm từ xuất hiện nhiều nhất trong một file văn bản.\n    \"\"\"\n    noi_dung = doc_file(file_name)\n\n    # Tách chuỗi thành danh sách các từ\n    danh_sach_tu = noi_dung.split()\n\n    # Sử dụng từ điển để đếm số lần xuất hiện của từng từ\n    tu_dem = {}\n    for tu in danh_sach_tu:\n        tu = tu.lower().strip('.,!?:;()[]')  # Chuyển về chữ thường và loại bỏ dấu câu\n        if tu in tu_dem:\n            tu_dem[tu] += 1\n        else:\n            tu_dem[tu] = 1\n\n    # Tìm từ xuất hiện nhiều nhất\n    tu_nhieu_nhat = max(tu_dem, key=tu_dem.get)\n\n    return tu_nhieu_nhat, tu_dem[tu_nhieu_nhat]\n\n# Đường dẫn tới file văn bản\nfile_name = 'example.txt'\n\n# Gọi hàm và in kết quả\ntu_nhieu_nhat, so_lan_xuat_hien = tim_tu_xuat_hien_nhieu_nhat(file_name)\nprint(f\"Từ xuất hiện nhiều nhất là: '{tu_nhieu_nhat}' với {so_lan_xuat_hien} lần xuất hiện\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 106,
    "level": "Nhóm 101-110",
    "title": "106 - Viết chương trình để tách các từ từ một chuỗi thành danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tách các từ từ một chuỗi thành danh sách. Nội dung chuỗi được lấy từ một file văn bản (.txt).",
    "hint": "1. Đọc nội dung từ file văn bản.\n2. Tách chuỗi thành danh sách các từ bằng cách sử dụng phương thức `split`.\n3. In ra danh sách các từ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def doc_file(file_name):\n    \"\"\"\n    Hàm để đọc nội dung từ một file văn bản.\n    \"\"\"\n    with open(file_name, 'r', encoding='utf-8') as file:\n        noi_dung = file.read()\n    return noi_dung\n\ndef tach_tu(file_name):\n    \"\"\"\n    Hàm để tách các từ từ một chuỗi thành danh sách.\n    \"\"\"\n    noi_dung = doc_file(file_name)\n\n    # Tách chuỗi thành danh sách các từ\n    danh_sach_tu = noi_dung.split()\n\n    return danh_sach_tu\n\n# Đường dẫn tới file văn bản\nfile_name = 'example.txt'\n\n# Gọi hàm và in kết quả\ndanh_sach_tu = tach_tu(file_name)\nprint(danh_sach_tu)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 107,
    "level": "Nhóm 101-110",
    "title": "107 - Viết chương trình để nối các từ trong danh sách thành một chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để nối các từ trong một danh sách thành một chuỗi.",
    "hint": "1. Khởi tạo một danh sách các từ.\n2. Sử dụng phương thức `join` để nối các từ trong danh sách thành một chuỗi.\n3. In ra chuỗi kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def noi_tu_thanh_chuoi(danh_sach_tu):\n    \"\"\"\n    Hàm để nối các từ trong danh sách thành một chuỗi.\n    \"\"\"\n    chuoi_ket_qua = ' '.join(danh_sach_tu)\n    return chuoi_ket_qua\n\n# Khởi tạo danh sách các từ\ndanh_sach_tu = [\"Đây\", \"là\", \"một\", \"chuỗi\", \"các\", \"từ\"]\n\n# Gọi hàm và in kết quả\nchuoi_ket_qua = noi_tu_thanh_chuoi(danh_sach_tu)\nprint(chuoi_ket_qua)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 108,
    "level": "Nhóm 101-110",
    "title": "108 - Viết chương trình để thay thế một từ trong chuỗi bằng từ khác",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để thay thế một từ trong chuỗi bằng từ khác.",
    "hint": "1. Nhận đầu vào là chuỗi ban đầu, từ cần thay thế và từ thay thế.\n2. Sử dụng phương thức `replace` để thay thế từ trong chuỗi.\n3. In ra chuỗi kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def thay_the_tu(chuoi, tu_cu, tu_moi):\n    \"\"\"\n    Hàm để thay thế một từ trong chuỗi bằng từ khác.\n    \"\"\"\n    chuoi_ket_qua = chuoi.replace(tu_cu, tu_moi)\n    return chuoi_ket_qua\n\n# Chuỗi ban đầu\nchuoi_ban_dau = \"Đây là một ví dụ về chuỗi.\"\n\n# Từ cần thay thế và từ thay thế\ntu_cu = \"ví dụ\"\ntu_moi = \"demo\"\n\n# Gọi hàm và in kết quả\nchuoi_ket_qua = thay_the_tu(chuoi_ban_dau, tu_cu, tu_moi)\nprint(chuoi_ket_qua)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 109,
    "level": "Nhóm 101-110",
    "title": "109 - Viết chương trình để loại bỏ các ký tự đặc biệt khỏi chuỗi",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để loại bỏ các ký tự đặc biệt khỏi chuỗi, chỉ giữ lại các ký tự chữ cái và số.",
    "hint": "1. Nhận đầu vào là một chuỗi chứa các ký tự đặc biệt.\n2. Sử dụng biểu thức chính quy `re` để loại bỏ các ký tự không phải chữ cái và số.\n3. In ra chuỗi kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import re\n\ndef loai_bo_ky_tu_dac_biet(chuoi):\n    \"\"\"\n    Hàm để loại bỏ các ký tự đặc biệt khỏi chuỗi, chỉ giữ lại chữ cái và số.\n    \"\"\"\n    chuoi_ket_qua = re.sub(r'[^A-Za-z0-9]', '', chuoi)\n    return chuoi_ket_qua\n\n# Chuỗi ban đầu chứa các ký tự đặc biệt\nchuoi_ban_dau = \"Hello, World! Đây là một chuỗi #123 với ký tự đặc biệt @2024.\"\n\n# Gọi hàm và in kết quả\nchuoi_ket_qua = loai_bo_ky_tu_dac_biet(chuoi_ban_dau)\nprint(chuoi_ket_qua)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 110,
    "level": "Nhóm 101-110",
    "title": "110 - Viết chương trình để kiểm tra một chuỗi có phải là palindrome không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra một chuỗi có phải là palindrome không. Palindrome là một chuỗi có thứ tự các ký tự giống nhau khi đọc từ trái sang phải và từ phải sang trái.",
    "hint": "1. Nhận đầu vào là một chuỗi.\n2. Loại bỏ khoảng trắng và chuyển đổi tất cả các ký tự thành chữ thường để so sánh chính xác.\n3. So sánh chuỗi với chuỗi đảo ngược của nó.\n4. Trả về kết quả kiểm tra.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def kiem_tra_palindrome(chuoi):\n    \"\"\"\n    Hàm để kiểm tra một chuỗi có phải là palindrome không.\n    \"\"\"\n    chuoi = chuoi.replace(\" \", \"\").lower()\n    return chuoi == chuoi[::-1]\n\n# Chuỗi cần kiểm tra\nchuoi1 = \"A man a plan a canal Panama\"\nchuoi2 = \"Hello World\"\n\n# Gọi hàm và in kết quả\nprint(kiem_tra_palindrome(chuoi1))  # True\nprint(kiem_tra_palindrome(chuoi2))  # False",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 111,
    "level": "Nhóm 111-120",
    "title": "111 - Viết chương trình để lấy ngày và giờ hiện tại",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy ngày và giờ hiện tại.",
    "hint": "1. Sử dụng thư viện `datetime` trong Python để lấy ngày và giờ hiện tại.\n2. Sử dụng phương thức `datetime.now()` để lấy thời gian hiện tại.\n3. Định dạng và in ra ngày và giờ hiện tại.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef lay_ngay_gio_hien_tai():\n    \"\"\"\n    Hàm để lấy ngày và giờ hiện tại.\n    \"\"\"\n    # Lấy thời gian hiện tại\n    hien_tai = datetime.now()\n\n    # Định dạng ngày và giờ hiện tại\n    ngay_gio_hien_tai = hien_tai.strftime(\"%Y-%m-%d %H:%M:%S\")\n    return ngay_gio_hien_tai\n\n# Gọi hàm và in kết quả\nprint(\"Ngày và giờ hiện tại là:\", lay_ngay_gio_hien_tai())",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 112,
    "level": "Nhóm 111-120",
    "title": "112 - Viết chương trình để lấy ngày hiện tại",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy ngày, tháng, năm, giờ, phút, giây hiện tại và xuất ra mỗi giá trị trên một dòng riêng biệt.",
    "hint": "1. Sử dụng thư viện `datetime` trong Python để lấy ngày và giờ hiện tại.\n2. Sử dụng phương thức `datetime.now()` để lấy thời gian hiện tại.\n3. Truy xuất các thành phần ngày, tháng, năm, giờ, phút, giây từ đối tượng `datetime`.\n4. In từng thành phần ra từng dòng.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef lay_ngay_thang_nam_gio_phut_giay_hien_tai():\n    \"\"\"\n    Hàm để lấy ngày, tháng, năm, giờ, phút, giây hiện tại và xuất ra từng dòng.\n    \"\"\"\n    # Lấy thời gian hiện tại\n    hien_tai = datetime.now()\n\n    # Truy xuất từng thành phần ngày, tháng, năm, giờ, phút, giây\n    nam = hien_tai.year\n    thang = hien_tai.month\n    ngay = hien_tai.day\n    gio = hien_tai.hour\n    phut = hien_tai.minute\n    giay = hien_tai.second\n\n    # In từng thành phần ra từng dòng\n    print(\"Năm:\", nam)\n    print(\"Tháng:\", thang)\n    print(\"Ngày:\", ngay)\n    print(\"Giờ:\", gio)\n    print(\"Phút:\", phut)\n    print(\"Giây:\", giay)\n\n# Gọi hàm và in kết quả\nlay_ngay_thang_nam_gio_phut_giay_hien_tai()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 113,
    "level": "Nhóm 111-120",
    "title": "113 - Viết chương trình để lấy thời gian hiện tại",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để lấy thời gian hiện tại và hiển thị nó theo hai kiểu: 24 giờ và 12 giờ (AM/PM).",
    "hint": "1. Sử dụng thư viện `datetime` trong Python để lấy thời gian hiện tại.\n2. Định dạng thời gian hiện tại theo định dạng 24 giờ.\n3. Định dạng thời gian hiện tại theo định dạng 12 giờ (AM/PM).",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef lay_thoi_gian_hien_tai():\n    \"\"\"\n    Hàm để lấy thời gian hiện tại theo định dạng 24 giờ và 12 giờ (AM/PM).\n    \"\"\"\n    # Lấy thời gian hiện tại\n    hien_tai = datetime.now()\n\n    # Định dạng thời gian theo kiểu 24 giờ\n    thoi_gian_24h = hien_tai.strftime(\"%H:%M:%S\")\n\n    # Định dạng thời gian theo kiểu 12 giờ (AM/PM)\n    thoi_gian_12h = hien_tai.strftime(\"%I:%M:%S %p\")\n\n    return thoi_gian_24h, thoi_gian_12h\n\n# Gọi hàm và in kết quả\nthoi_gian_24h, thoi_gian_12h = lay_thoi_gian_hien_tai()\nprint(\"Thời gian hiện tại theo kiểu 24 giờ:\", thoi_gian_24h)\nprint(\"Thời gian hiện tại theo kiểu 12 giờ (AM/PM):\", thoi_gian_12h)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 114,
    "level": "Nhóm 111-120",
    "title": "114 - Viết chương trình để chuyển đổi định dạng ngày tháng",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để chuyển đổi định dạng ngày tháng từ định dạng này sang định dạng khác.",
    "hint": "1. Nhận đầu vào là một chuỗi ngày tháng theo định dạng ban đầu.\n2. Sử dụng thư viện `datetime` để phân tích chuỗi ngày tháng theo định dạng ban đầu.\n3. Chuyển đổi ngày tháng thành định dạng mới bằng cách sử dụng phương thức `strftime`.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef chuyen_doi_dinh_dang_ngay_thang(ngay_thang, dinh_dang_cu, dinh_dang_moi):\n    \"\"\"\n    Hàm để chuyển đổi định dạng ngày tháng.\n    \"\"\"\n    # Chuyển đổi chuỗi ngày tháng thành đối tượng datetime\n    ngay_thang_obj = datetime.strptime(ngay_thang, dinh_dang_cu)\n\n    # Chuyển đổi đối tượng datetime thành chuỗi theo định dạng mới\n    ngay_thang_moi = ngay_thang_obj.strftime(dinh_dang_moi)\n\n    return ngay_thang_moi\n\n# Định dạng cũ và mới\nngay_thang_cu = \"24-05-2024\"\ndinh_dang_cu = \"%d-%m-%Y\"\ndinh_dang_moi = \"%Y/%m/%d\"\n\n# Gọi hàm và in kết quả\nngay_thang_moi = chuyen_doi_dinh_dang_ngay_thang(ngay_thang_cu, dinh_dang_cu, dinh_dang_moi)\nprint(\"Ngày tháng mới theo định dạng:\", ngay_thang_moi)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 115,
    "level": "Nhóm 111-120",
    "title": "115 - Viết chương trình để tính thời gian chênh lệch giữa hai ngày",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính thời gian chênh lệch giữa hai ngày.",
    "hint": "1. Nhận đầu vào là hai chuỗi ngày tháng theo định dạng cố định.\n2. Sử dụng thư viện `datetime` để chuyển đổi chuỗi ngày tháng thành đối tượng `datetime`.\n3. Tính toán chênh lệch giữa hai ngày bằng cách trừ hai đối tượng `datetime`.\n4. Xuất kết quả là chênh lệch thời gian giữa hai ngày.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef tinh_thoi_gian_chenh_lech(ngay1, ngay2, dinh_dang):\n    \"\"\"\n    Hàm để tính thời gian chênh lệch giữa hai ngày.\n    \"\"\"\n    # Chuyển đổi chuỗi ngày tháng thành đối tượng datetime\n    ngay1_obj = datetime.strptime(ngay1, dinh_dang)\n    ngay2_obj = datetime.strptime(ngay2, dinh_dang)\n\n    # Tính toán chênh lệch thời gian\n    chenh_lech = ngay2_obj - ngay1_obj\n\n    return chenh_lech\n\n# Ngày tháng đầu vào\nngay1 = \"01-01-2020\"\nngay2 = \"24-05-2024\"\ndinh_dang = \"%d-%m-%Y\"\n\n# Gọi hàm và in kết quả\nchenh_lech = tinh_thoi_gian_chenh_lech(ngay1, ngay2, dinh_dang)\nprint(\"Chênh lệch thời gian giữa hai ngày là:\", chenh_lech)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 116,
    "level": "Nhóm 111-120",
    "title": "116 - Viết chương trình để tính thời gian chênh lệch giữa hai thời gian",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính thời gian chênh lệch giữa hai thời gian.",
    "hint": "1. Nhận đầu vào là hai chuỗi thời gian theo định dạng cố định.\n2. Sử dụng thư viện `datetime` để chuyển đổi chuỗi thời gian thành đối tượng `datetime`.\n3. Tính toán chênh lệch giữa hai thời gian bằng cách trừ hai đối tượng `datetime`.\n4. Xuất kết quả là chênh lệch thời gian giữa hai thời gian.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef tinh_thoi_gian_chenh_lech(thoi_gian1, thoi_gian2, dinh_dang):\n    \"\"\"\n    Hàm để tính thời gian chênh lệch giữa hai thời gian.\n    \"\"\"\n    # Chuyển đổi chuỗi thời gian thành đối tượng datetime\n    thoi_gian1_obj = datetime.strptime(thoi_gian1, dinh_dang)\n    thoi_gian2_obj = datetime.strptime(thoi_gian2, dinh_dang)\n\n    # Tính toán chênh lệch thời gian\n    chenh_lech = thoi_gian2_obj - thoi_gian1_obj\n\n    return chenh_lech\n\n# Thời gian đầu vào\nthoi_gian1 = \"14:30:00\"\nthoi_gian2 = \"18:45:00\"\ndinh_dang = \"%H:%M:%S\"\n\n# Gọi hàm và in kết quả\nchenh_lech = tinh_thoi_gian_chenh_lech(thoi_gian1, thoi_gian2, dinh_dang)\nprint(\"Chênh lệch thời gian giữa hai thời gian là:\", chenh_lech)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 117,
    "level": "Nhóm 111-120",
    "title": "117 - Viết chương trình để tính số ngày từ ngày hiện tại đến một ngày nhất định",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính số ngày từ ngày hiện tại đến một ngày nhất định trong tương lai.",
    "hint": "1. Sử dụng thư viện `datetime` để lấy ngày hiện tại.\n2. Nhận đầu vào là một chuỗi ngày tháng của ngày đích theo định dạng cố định.\n3. Chuyển đổi chuỗi ngày tháng của ngày đích thành đối tượng `datetime`.\n4. Tính toán chênh lệch giữa ngày hiện tại và ngày đích bằng cách trừ hai đối tượng `datetime`.\n5. Xuất kết quả là số ngày chênh lệch.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef tinh_so_ngay_den_ngay_dich(ngay_dich, dinh_dang):\n    \"\"\"\n    Hàm để tính số ngày từ ngày hiện tại đến một ngày nhất định.\n    \"\"\"\n    # Lấy ngày hiện tại\n    ngay_hien_tai = datetime.now()\n\n    # Chuyển đổi chuỗi ngày tháng của ngày đích thành đối tượng datetime\n    ngay_dich_obj = datetime.strptime(ngay_dich, dinh_dang)\n\n    # Tính toán chênh lệch ngày\n    chenh_lech = ngay_dich_obj - ngay_hien_tai\n\n    return chenh_lech.days\n\n# Ngày đích đầu vào\nngay_dich = \"31-12-2024\"\ndinh_dang = \"%d-%m-%Y\"\n\n# Gọi hàm và in kết quả\nso_ngay = tinh_so_ngay_den_ngay_dich(ngay_dich, dinh_dang)\nprint(\"Số ngày từ ngày hiện tại đến ngày đích là:\", so_ngay)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 118,
    "level": "Nhóm 111-120",
    "title": "118 - Viết chương trình để tính số giây từ thời gian hiện tại đến một thời gian nhất định",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính số giây từ thời gian hiện tại đến một thời gian nhất định trong tương lai.",
    "hint": "1. Sử dụng thư viện `datetime` để lấy thời gian hiện tại.\n2. Nhận đầu vào là một chuỗi thời gian của thời gian đích theo định dạng cố định.\n3. Chuyển đổi chuỗi thời gian của thời gian đích thành đối tượng `datetime`.\n4. Tính toán chênh lệch giữa thời gian hiện tại và thời gian đích bằng cách trừ hai đối tượng `datetime`.\n5. Xuất kết quả là số giây chênh lệch.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from datetime import datetime\n\ndef tinh_so_giay_den_thoi_gian_dich(thoi_gian_dich, dinh_dang):\n    \"\"\"\n    Hàm để tính số giây từ thời gian hiện tại đến một thời gian nhất định.\n    \"\"\"\n    # Lấy thời gian hiện tại\n    thoi_gian_hien_tai = datetime.now()\n\n    # Chuyển đổi chuỗi thời gian của thời gian đích thành đối tượng datetime\n    thoi_gian_dich_obj = datetime.strptime(thoi_gian_dich, dinh_dang)\n\n    # Tính toán chênh lệch thời gian\n    chenh_lech = thoi_gian_dich_obj - thoi_gian_hien_tai\n\n    return chenh_lech.total_seconds()\n\n# Thời gian đích đầu vào\nthoi_gian_dich = \"31-12-2024 23:59:59\"\ndinh_dang = \"%d-%m-%Y %H:%M:%S\"\n\n# Gọi hàm và in kết quả\nso_giay = tinh_so_giay_den_thoi_gian_dich(thoi_gian_dich, dinh_dang)\nprint(\"Số giây từ thời gian hiện tại đến thời gian đích là:\", so_giay)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 119,
    "level": "Nhóm 111-120",
    "title": "119 - Viết chương trình để in lịch của một tháng nhất định",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để in lịch của một tháng nhất định.",
    "hint": "1. Sử dụng thư viện `calendar` trong Python.\n2. Nhận đầu vào là năm và tháng.\n3. Sử dụng phương thức `month()` của đối tượng `TextCalendar` để in lịch của tháng.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import calendar\n\ndef in_lich_thang(nam, thang):\n    \"\"\"\n    Hàm để in lịch của một tháng nhất định.\n    \"\"\"\n    # Tạo đối tượng TextCalendar\n    cal = calendar.TextCalendar(calendar.SUNDAY)\n\n    # In lịch của tháng\n    # Lấy chuỗi lịch của tháng\n    # - nam: năm\n    # - thang: tháng\n    # - return:\n    #   - chuỗi lịch của tháng\n    #   - mỗi hàng của lịch là một tuần, bắt đầu từ thứ hai\n    #   - mỗi tuần bắt đầu từ chủ nhật\n    #   - mỗi ngày được in ra với độ rộng 3 ký tự\n    #   - mỗi hàng có độ rộng 20 ký tự\n    #   - mỗi hàng được kết thúc bởi ký tự xuống dòng\n    #   - mỗi tháng bắt đầu bởi một hàng trống\n    #   - mỗi tháng kết thúc bởi hai hàng trống\n    # Lưu ý: Đối số thứ hai của hàm formatmonth() là thứ bắt đầu của tuần\n    lich_thang = cal.formatmonth(nam, thang)\n\n    # In lịch\n    print(lich_thang)\n\n# Năm và tháng đầu vào\nnam = 2024\nthang = 5\n\n# Gọi hàm và in kết quả\nin_lich_thang(nam, thang)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 120,
    "level": "Nhóm 111-120",
    "title": "120 - Viết chương trình để in lịch của một năm nhất định",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để in lịch của một năm nhất định.",
    "hint": "1. Sử dụng thư viện `calendar` trong Python.\n2. Nhận đầu vào là năm.\n3. Sử dụng phương thức `prcal()` của đối tượng `TextCalendar` để in lịch của năm.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import calendar\n\ndef in_lich_nam(nam):\n    \"\"\"\n    Hàm để in lịch của một năm nhất định.\n    \"\"\"\n    # Tạo đối tượng TextCalendar\n    cal = calendar.TextCalendar(calendar.SUNDAY)\n\n    # In lịch của năm\n    lich_nam = cal.formatyear(nam)\n    print(lich_nam)\n\n# Năm đầu vào\nnam = 2024\n\n# Gọi hàm và in kết quả\nin_lich_nam(nam)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 121,
    "level": "Nhóm 121-130",
    "title": "121 - Viết chương trình để sử dụng hàm map để nhân đôi các phần tử trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `map()` để nhân đôi các phần tử trong một danh sách.",
    "hint": "1. Nhận đầu vào là một danh sách các số.\n2. Định nghĩa một hàm nhân đôi một số.\n3. Sử dụng hàm `map()` để áp dụng hàm nhân đôi lên mỗi phần tử của danh sách.\n4. Xuất kết quả là danh sách mới với các phần tử đã được nhân đôi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def double(n):\n    \"\"\"\n    Hàm để nhân đôi một số.\n    \"\"\"\n    return n * 2\n\n# Danh sách đầu vào\nnumbers = [1, 2, 3, 4, 5]\n\n# Sử dụng hàm map để nhân đôi các phần tử trong danh sách\ndoubled_numbers = list(map(double, numbers))\n\nprint(\"Danh sách sau khi nhân đôi các phần tử:\", doubled_numbers)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 122,
    "level": "Nhóm 121-130",
    "title": "122 - Viết chương trình để sử dụng hàm filter để lọc các số chẵn trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `filter()` để lọc ra các số chẵn từ một danh sách.",
    "hint": "1. Nhận đầu vào là một danh sách các số.\n2. Định nghĩa một hàm kiểm tra một số có phải là số chẵn hay không.\n3. Sử dụng hàm `filter()` để áp dụng hàm kiểm tra lên mỗi phần tử của danh sách.\n4. Xuất kết quả là danh sách mới chỉ chứa các số chẵn.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_even(n):\n    \"\"\"\n    Hàm để kiểm tra một số có phải là số chẵn hay không.\n    \"\"\"\n    return n % 2 == 0\n\n# Danh sách đầu vào\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]\n\n# Sử dụng hàm filter để lọc các số chẵn trong danh sách\neven_numbers = list(filter(is_even, numbers))\n\nprint(\"Danh sách các số chẵn:\", even_numbers)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 123,
    "level": "Nhóm 121-130",
    "title": "124 - Viết chương trình để sử dụng hàm reduce để tính tổng các phần tử trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `reduce()` để tính tổng các phần tử trong một danh sách.",
    "hint": "1. Nhận đầu vào là một danh sách các số.\n2. Định nghĩa một hàm để tính tổng hai số.\n3. Sử dụng hàm `reduce()` để áp dụng hàm tính tổng lên mỗi phần tử của danh sách.\n4. Xuất kết quả là tổng của các phần tử trong danh sách.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from functools import reduce\n\ndef add(x, y):\n    \"\"\"\n    Hàm để tính tổng hai số.\n    \"\"\"\n    return x + y\n\n# Danh sách đầu vào\nnumbers = [1, 2, 3, 4, 5]\n\n# Sử dụng hàm reduce để tính tổng các phần tử trong danh sách\ntotal = reduce(add, numbers)\n\nprint(\"Tổng các phần tử trong danh sách:\", total)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 124,
    "level": "Nhóm 121-130",
    "title": "124 - Viết chương trình để sử dụng hàm lambda để tính lũy thừa của một số",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `lambda` để tính lũy thừa của một số.",
    "hint": "1. Nhận đầu vào là một số và một số mũ.\n2. Định nghĩa một hàm lambda để tính lũy thừa của một số.\n3. Áp dụng hàm lambda lên số và số mũ.\n4. Xuất kết quả là lũy thừa của số.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa hàm lambda để tính lũy thừa của một số\npower = lambda x, y: x ** y\n\n# Số và số mũ\nnumber = 2\nexponent = 3\n\n# Tính lũy thừa của số\nresult = power(number, exponent)\n\nprint(f\"{number} lũy thừa {exponent} là: {result}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 125,
    "level": "Nhóm 121-130",
    "title": "125 - Viết chương trình để sử dụng hàm lambda để kiểm tra số chẵn lẻ",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `lambda` để kiểm tra một số là chẵn hay lẻ.",
    "hint": "1. Nhận đầu vào là một số.\n2. Định nghĩa một hàm lambda để kiểm tra một số là chẵn hay lẻ.\n3. Áp dụng hàm lambda lên số.\n4. Xuất kết quả là \"Chẵn\" nếu số là chẵn, và \"Lẻ\" nếu số là lẻ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa hàm lambda để kiểm tra một số là chẵn hay lẻ\nis_even = lambda x: \"Chẵn\" if x % 2 == 0 else \"Lẻ\"\n\n# Số cần kiểm tra\nnumber = 3\n\n# Kiểm tra số là chẵn hay lẻ\nresult = is_even(number)\n\nprint(f\"Số {number} là: {result}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 126,
    "level": "Nhóm 121-130",
    "title": "126 - Viết chương trình để sử dụng hàm map với lambda để nhân đôi các phần tử trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `map()` và hàm `lambda` để nhân đôi các phần tử trong một danh sách.",
    "hint": "1. Định nghĩa một hàm lambda để nhân đôi một số.\n2. Sử dụng hàm `map()` để áp dụng hàm lambda lên từng phần tử của danh sách.\n3. Chuyển đổi kết quả trả về từ `map()` thành danh sách.\n4. Xuất danh sách kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa hàm lambda để nhân đôi một số\ndouble = lambda x: x * 2\n\n# Danh sách cần nhân đôi các phần tử\nnumbers = [1, 2, 3, 4, 5]\n\n# Nhân đôi các phần tử trong danh sách\nresult = list(map(double, numbers))\n\nprint(f\"Danh sách sau khi nhân đôi các phần tử: {result}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 127,
    "level": "Nhóm 121-130",
    "title": "127 - Viết chương trình để sử dụng hàm filter với lambda để lọc các số lớn hơn 10 trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `filter()` và hàm `lambda` để lọc ra các số lớn hơn 10 từ một danh sách.",
    "hint": "1. Định nghĩa một hàm lambda để kiểm tra một số có lớn hơn 10 hay không.\n2. Sử dụng hàm `filter()` để áp dụng hàm lambda lên từng phần tử của danh sách.\n3. Chuyển đổi kết quả trả về từ `filter()` thành danh sách.\n4. Xuất danh sách kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa hàm lambda để kiểm tra một số có lớn hơn 10 hay không\ngreater_than_10 = lambda x: x > 10\n\n# Danh sách cần lọc các số lớn hơn 10\nnumbers = [5, 10, 15, 20, 25]\n\n# Lọc các số lớn hơn 10 trong danh sách\nresult = list(filter(greater_than_10, numbers))\n\nprint(f\"Danh sách sau khi lọc các số lớn hơn 10: {result}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 128,
    "level": "Nhóm 121-130",
    "title": "128 - Viết chương trình để sử dụng hàm reduce với lambda để tính tích các phần tử trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `reduce()` và hàm `lambda` để tính tích của tất cả các phần tử trong một danh sách.",
    "hint": "1. Import hàm `reduce()` từ module `functools`.\n2. Định nghĩa một hàm lambda để nhân hai số lại với nhau.\n3. Sử dụng hàm `reduce()` để áp dụng hàm lambda lên từng cặp phần tử của danh sách.\n4. Xuất kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "from functools import reduce\n\n# Định nghĩa hàm lambda để nhân hai số lại với nhau\nmultiply = lambda x, y: x * y\n\n# Danh sách cần tính tích các phần tử\nnumbers = [1, 2, 3, 4, 5]\n\n# Tính tích các phần tử trong danh sách\nresult = reduce(multiply, numbers)\n\nprint(f\"Tích của các phần tử trong danh sách: {result}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 129,
    "level": "Nhóm 121-130",
    "title": "129 - Viết chương trình để sử dụng hàm lambda để sắp xếp danh sách từ điển theo giá trị",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `lambda` để sắp xếp một danh sách từ điển theo giá trị.",
    "hint": "1. Định nghĩa một hàm lambda để lấy giá trị từ một từ điển.\n2. Sử dụng hàm `sorted()` để sắp xếp danh sách từ điển theo giá trị.\n3. Xuất danh sách đã được sắp xếp.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Danh sách từ điển cần sắp xếp\ndict_list = [{'name': 'John', 'age': 20}, {'name': 'Jane', 'age': 22}, {'name': 'Doe', 'age': 19}]\n\n# Sắp xếp danh sách từ điển theo giá trị của 'age'\nsorted_list = sorted(dict_list, key=lambda x: x['age'])\n\nprint(f\"Danh sách sau khi sắp xếp: {sorted_list}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 130,
    "level": "Nhóm 121-130",
    "title": "130 - Viết chương trình để sử dụng hàm lambda để tìm số lớn nhất trong danh sách",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python sử dụng hàm `lambda` để tìm số lớn nhất trong một danh sách.",
    "hint": "1. Sử dụng hàm `max()` để tìm số lớn nhất trong danh sách.\n2. Xuất số lớn nhất.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Danh sách cần tìm số lớn nhất\nnumbers = [1, 2, 3, 4, 5]\n\n# Tìm số lớn nhất trong danh sách\nmax_number = max(numbers, key=lambda x: x)\n\nprint(f\"Số lớn nhất trong danh sách: {max_number}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 131,
    "level": "Nhóm 131-140",
    "title": "131 - Viết chương trình để tính dãy Fibonacci",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tính dãy Fibonacci bằng hai phương pháp: sử dụng vòng lặp `for` và sử dụng đệ quy.",
    "hint": "1. **Phương pháp sử dụng vòng lặp `for`:**\n   - Tạo hai biến để lưu hai số đầu tiên của dãy Fibonacci.\n   - Sử dụng vòng lặp để tính các số Fibonacci tiếp theo.\n   - Lưu các số Fibonacci vào danh sách và trả về danh sách đó.\n2. **Phương pháp sử dụng đệ quy:**\n   - Định nghĩa một hàm đệ quy để tính số Fibonacci tại vị trí `n`.\n   - Gọi hàm đệ quy này để tính và in các số Fibonacci.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def fibonacci_for(n):\n    \"\"\"\n    Hàm để tính dãy Fibonacci sử dụng vòng lặp for.\n    \"\"\"\n    if n <= 0:\n        return []\n    elif n == 1:\n        return [0]\n    elif n == 2:\n        return [0, 1]\n\n    fibo_seq = [0, 1]\n    for i in range(2, n):\n        next_fibo = fibo_seq[-1] + fibo_seq[-2]\n        fibo_seq.append(next_fibo)\n\n    return fibo_seq\n\n# Số lượng phần tử Fibonacci cần tính\nn = 10\n\n# Gọi hàm và in kết quả\nfibo_seq = fibonacci_for(n)\nprint(\"Dãy Fibonacci sử dụng vòng lặp for:\", fibo_seq)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 132,
    "level": "Nhóm 131-140",
    "title": "132 - Viết chương trình để in ra 10 số hạnh phúc đầu tiên",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để in ra 10 số hạnh phúc đầu tiên.",
    "hint": "1. **Định nghĩa số hạnh phúc:**\n   - Một số hạnh phúc là một số tự nhiên mà khi thay thế nó bằng tổng bình phương các chữ số của nó và lặp lại quá trình này, bạn sẽ nhận được số 1.\n   - Nếu không, bạn sẽ rơi vào một vòng lặp vô hạn.\n2. **Thuật toán:**\n   - Viết hàm để kiểm tra xem một số có phải là số hạnh phúc hay không.\n   - Sử dụng vòng lặp để tìm và in ra 10 số hạnh phúc đầu tiên.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_happy_number(n):\n    \"\"\"\n    Hàm kiểm tra một số có phải là số hạnh phúc hay không.\n    \"\"\"\n    seen = set()\n    while n != 1 and n not in seen:\n        seen.add(n)\n        n = sum(int(char) ** 2 for char in str(n))\n    return n == 1\n\ndef first_n_happy_numbers(n):\n    \"\"\"\n    Hàm trả về danh sách n số hạnh phúc đầu tiên.\n    \"\"\"\n    happy_numbers = []\n    num = 1\n    while len(happy_numbers) < n:\n        if is_happy_number(num):\n            happy_numbers.append(num)\n        num += 1\n    return happy_numbers\n\n# Số lượng số hạnh phúc cần tìm\nn = 10\n\n# Gọi hàm và in kết quả\nhappy_numbers = first_n_happy_numbers(n)\nprint(\"10 số hạnh phúc đầu tiên:\", happy_numbers)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 133,
    "level": "Nhóm 131-140",
    "title": "133 - Viết chương trình để tìm bội số chung nhỏ nhất (BSCNN) của hai số",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để tìm bội số chung nhỏ nhất (BSCNN) của hai số.",
    "hint": "1. **Định nghĩa BSCNN:**\n   - Bội số chung nhỏ nhất của hai số a và b là số nhỏ nhất chia hết cho cả a và b.\n2. **Thuật toán:**\n   - Sử dụng công thức: BSCNN(a, b) = (a \\* b) / Ước số chung lớn nhất (ƯSCNN) của a và b.\n   - Sử dụng hàm `gcd` từ thư viện `math` để tính Ước số chung lớn nhất (ƯSCNN).",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import math\n\ndef lcm(a, b):\n    \"\"\"\n    Hàm để tìm bội số chung nhỏ nhất (BSCNN) của hai số.\n    \"\"\"\n    return abs(a * b) // math.gcd(a, b)\n\n# Hai số đầu vào\na = 15\nb = 20\n\n# Gọi hàm và in kết quả\nbscnn = lcm(a, b)\nprint(f\"Bội số chung nhỏ nhất của {a} và {b} là: {bscnn}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 134,
    "level": "Nhóm 131-140",
    "title": "134 - Viết chương trình để kiểm tra một số có phải là số nguyên tố không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình để kiểm tra xem một số có phải là số nguyên tố hay không, sử dụng phương pháp đệ quy.",
    "hint": "1. **Định nghĩa số nguyên tố:**\n   - Một số nguyên tố là một số tự nhiên lớn hơn 1 và chỉ chia hết cho 1 và chính nó.\n2. **Phương pháp đệ quy:**\n   - Kiểm tra xem số đó có chia hết cho bất kỳ số nào từ 2 đến căn bậc hai của số đó hay không.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_prime_recursive(n, divisor=None):\n    \"\"\"\n    Hàm đệ quy để kiểm tra số nguyên tố.\n    \"\"\"\n    if divisor is None:\n        divisor = n - 1\n\n    if n < 2:\n        return False\n    if divisor == 1:\n        return True\n    if n % divisor == 0:\n        return False\n\n    return is_prime_recursive(n, divisor - 1)\n\n# Kiểm tra hàm với một số đầu vào\nnumber = 29\n\nif is_prime_recursive(number):\n    print(f\"{number} là số nguyên tố.\")\nelse:\n    print(f\"{number} không phải là số nguyên tố.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 135,
    "level": "Nhóm 131-140",
    "title": "135 - chương trình để tìm tất cả các số nguyên tố từ 1 đến 100",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python để tìm tất cả các số nguyên tố trong khoảng từ 1 đến 100. Số nguyên tố là số chỉ chia hết cho 1 và chính nó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_prime(n):\n    # Kiểm tra nếu n nhỏ hơn 2, thì không phải là số nguyên tố\n    if n < 2:\n        return False\n    # Kiểm tra các ước từ 2 đến căn bậc hai của n\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\n# Danh sách để lưu trữ các số nguyên tố\nprime_numbers = []\n\n# Kiểm tra các số từ 1 đến 100\nfor num in range(1, 101):\n    if is_prime(num):\n        prime_numbers.append(num)\n\n# In danh sách các số nguyên tố từ 1 đến 100\nprint(prime_numbers)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 136,
    "level": "Nhóm 131-140",
    "title": "136 - Viết chương trình để tính tổng các số từ 1 đến n",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python để tính tổng các số từ 1 đến n, trong đó n là một số nguyên dương được nhập vào bởi người dùng.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def calculate_sum(n):\n    # Tính tổng các số từ 1 đến n\n    return sum(range(1, n + 1))\n\n# Nhập giá trị n từ người dùng\nn = int(input(\"Nhập một số nguyên dương n: \"))\n\n# Kiểm tra nếu n là số nguyên dương\nif n > 0:\n    # Tính tổng và in kết quả\n    total_sum = calculate_sum(n)\n    print(f\"Tổng các số từ 1 đến {n} là: {total_sum}\")\nelse:\n    print(\"Vui lòng nhập một số nguyên dương.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 137,
    "level": "Nhóm 131-140",
    "title": "137 - Viết chương trình để tính sin(x) & cos(x) bằng các triển khai chuỗi Taylor",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python để tính giá trị của hàm sin(x) và cos(x) bằng cách triển khai chuỗi Taylor. Chuỗi Taylor là một cách để biểu diễn các hàm số dưới dạng tổng của các đa thức vô hạn.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import math\n\ndef taylor_sin(x, terms):\n    sin_x = 0\n    for n in range(terms):\n        sign = (-1)**n\n        sin_x += sign * (x**(2*n + 1)) / math.factorial(2*n + 1)\n    return sin_x\n\ndef taylor_cos(x, terms):\n    cos_x = 0\n    for n in range(terms):\n        sign = (-1)**n\n        cos_x += sign * (x**(2*n)) / math.factorial(2*n)\n    return cos_x\n\n# Nhập giá trị x từ người dùng (góc tính theo radian)\nx = float(input(\"Nhập giá trị của x (radian): \"))\n\n# Nhập số lượng phần tử của chuỗi Taylor\nterms = int(input(\"Nhập số lượng phần tử của chuỗi Taylor: \"))\n\n# Tính giá trị sin(x) và cos(x) bằng chuỗi Taylor\nsin_x = taylor_sin(x, terms)\ncos_x = taylor_cos(x, terms)\n\n# In kết quả\nprint(f\"Giá trị sin({x}) bằng chuỗi Taylor với {terms} phần tử là: {sin_x}\")\nprint(f\"Giá trị cos({x}) bằng chuỗi Taylor với {terms} phần tử là: {cos_x}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 138,
    "level": "Nhóm 131-140",
    "title": "138 - Viết chương trình để tính Lôgarit tự nhiên ln(x)",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python để tính giá trị của lôgarit tự nhiên `ln(x)` bằng cách triển khai chuỗi Taylor. Chúng ta sẽ sử dụng chuỗi Taylor cho `ln(x)` để thực hiện việc này.",
    "hint": "1. **Nhập giá trị x từ người dùng.**\n2. **Kiểm tra điều kiện x > 0 và x ≠ 1.**\n3. **Triển khai chuỗi Taylor để tính `ln(x)`:**\n   - Nếu x > 0 và x ≠ 1, sử dụng chuỗi Taylor để tính toán `ln(x)`.\n4. **In ra kết quả của `ln(x)`.**",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def taylor_ln(x, terms):\n    if x <= 0:\n        raise ValueError(\"Giá trị của x phải lớn hơn 0\")\n    if x == 1:\n        return 0\n\n    # Sử dụng ln(x) = 2 * sum((y^n / n) for n in range(1, terms + 1))\n    # với y = (x - 1) / (x + 1)\n    y = (x - 1) / (x + 1)\n    ln_x = 0\n    for n in range(1, terms + 1):\n        ln_x += (y**(2*n - 1)) / (2*n - 1)\n    return 2 * ln_x\n\n# Nhập giá trị x từ người dùng\nx = float(input(\"Nhập giá trị của x (x > 0 và x ≠ 1): \"))\n\n# Nhập số lượng phần tử của chuỗi Taylor\nterms = int(input(\"Nhập số lượng phần tử của chuỗi Taylor: \"))\n\n# Tính giá trị ln(x) bằng chuỗi Taylor\ntry:\n    ln_x = taylor_ln(x, terms)\n    print(f\"Giá trị ln({x}) bằng chuỗi Taylor với {terms} phần tử là: {ln_x}\")\nexcept ValueError as e:\n    print(e)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 139,
    "level": "Nhóm 131-140",
    "title": "139 - Viết chương trình để in ra n số hoàn hảo đầu tiên",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python để in ra n số hoàn hảo đầu tiên. Số hoàn hảo là một số nguyên dương mà tổng các ước số dương (không bao gồm chính nó) bằng chính nó. Ví dụ, 6 là một số hoàn hảo vì các ước số dương của nó là 1, 2, 3 và 1 + 2 + 3 = 6.",
    "hint": "1. **Nhập giá trị n từ người dùng.**\n2. **Khởi tạo danh sách rỗng để lưu các số hoàn hảo.**\n3. **Khởi tạo biến đếm để kiểm tra các số nguyên dương liên tiếp.**\n4. **Sử dụng vòng lặp để tìm các số hoàn hảo:**\n   - Với mỗi số nguyên dương, tính tổng các ước số dương của nó.\n   - Nếu tổng này bằng chính số đó, thêm số đó vào danh sách.\n5. **Tiếp tục vòng lặp cho đến khi tìm đủ n số hoàn hảo.**\n6. **In ra danh sách n số hoàn hảo đầu tiên.**",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_perfect_number(num):\n    # Tính tổng các ước số dương của num (không bao gồm chính nó)\n    sum_of_divisors = sum([i for i in range(1, num) if num % i == 0])\n    return sum_of_divisors == num\n\ndef find_perfect_numbers(n):\n    perfect_numbers = []\n    number = 1\n    while len(perfect_numbers) < n:\n        if is_perfect_number(number):\n            perfect_numbers.append(number)\n        number += 1\n    return perfect_numbers\n\n# Nhập giá trị n từ người dùng\nn = int(input(\"Nhập số lượng số hoàn hảo cần tìm: \"))\n\n# Tìm và in ra n số hoàn hảo đầu tiên\nperfect_numbers = find_perfect_numbers(n)\nprint(f\"{n} số hoàn hảo đầu tiên là: {perfect_numbers}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 140,
    "level": "Nhóm 131-140",
    "title": "140 - Viết chương trình để in ra các số Armstrong từ 1 đến 1000",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python để in ra các số Armstrong từ 1 đến 1000. Số Armstrong (hay còn gọi là số Narcissistic) là một số mà tổng các lũy thừa bậc n của các chữ số của nó bằng chính nó, trong đó n là số chữ số của số đó. Ví dụ, 153 là một số Armstrong vì `1^3 + 5^3 + 3^3 = 153`.",
    "hint": "1. **Khởi tạo danh sách rỗng để lưu các số Armstrong.**\n2. **Sử dụng vòng lặp để kiểm tra các số từ 1 đến 1000.**\n   - Tính số lượng chữ số của số hiện tại.\n   - Tính tổng các lũy thừa bậc n của các chữ số của số hiện tại.\n   - Nếu tổng này bằng chính số đó, thêm số đó vào danh sách.\n3. **In ra danh sách các số Armstrong.**",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_armstrong_number(num):\n    # Chuyển số thành chuỗi để dễ dàng truy cập từng chữ số\n    num_str = str(num)\n    # Tính số lượng chữ số\n    num_digits = len(num_str)\n    # Tính tổng các lũy thừa bậc num_digits của các chữ số\n    sum_of_powers = sum(int(digit)**num_digits for digit in num_str)\n    # Kiểm tra nếu tổng này bằng chính số đó\n    return sum_of_powers == num\n\n# Danh sách để lưu trữ các số Armstrong\narmstrong_numbers = []\n\n# Kiểm tra các số từ 1 đến 1000\nfor num in range(1, 1001):\n    if is_armstrong_number(num):\n        armstrong_numbers.append(num)\n\n# In danh sách các số Armstrong từ 1 đến 1000\nprint(f\"Các số Armstrong từ 1 đến 1000 là: {armstrong_numbers}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 141,
    "level": "Nhóm 141-150",
    "title": "141 - Viết chương trình để tính tổng, hiệu, tích và thương của hai phân số",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tính tổng, hiệu, tích và thương của hai phân số.",
    "hint": "1. Định nghĩa một lớp `Fraction` với hai thuộc tính `numerator` (tử số) và `denominator` (mẫu số).\n2. Định nghĩa các phương thức `add`, `subtract`, `multiply` và `divide` để tính tổng, hiệu, tích và thương của hai phân số.\n3. Xuất kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def gcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\nclass MyFraction:\n    def __init__(self, numerator, denominator):\n        self.numerator = numerator\n        self.denominator = denominator\n\n    def add(self, other):\n        numerator = self.numerator * other.denominator + self.denominator * other.numerator\n        denominator = self.denominator * other.denominator\n        return f\"{numerator // gcd(numerator, denominator)}/{denominator // gcd(numerator, denominator)}\"\n\n    def subtract(self, other):\n        numerator = self.numerator * other.denominator - self.denominator * other.numerator\n        denominator = self.denominator * other.denominator\n        return f\"{numerator // gcd(numerator, denominator)}/{denominator // gcd(numerator, denominator)}\"\n\n    def multiply(self, other):\n        numerator = self.numerator * other.numerator\n        denominator = self.denominator * other.denominator\n        return f\"{numerator // gcd(numerator, denominator)}/{denominator // gcd(numerator, denominator)}\"\n\n    def divide(self, other):\n        numerator = self.numerator * other.denominator\n        denominator = self.denominator * other.numerator\n        return f\"{numerator // gcd(numerator, denominator)}/{denominator // gcd(numerator, denominator)}\"\n\n\n# Test\nfrac1 = MyFraction(1, 2)\nfrac2 = MyFraction(2, 3)\n\nprint(f\"Tổng: {frac1.add(frac2)}\")\nprint(f\"Hiệu: {frac1.subtract(frac2)}\")\nprint(f\"Tích: {frac1.multiply(frac2)}\")\nprint(f\"Thương: {frac1.divide(frac2)}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 142,
    "level": "Nhóm 141-150",
    "title": "142 - Viết chương trình để tìm nghiệm của phương trình bậc 2 (ax^2 + bx + c = 0)",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tìm nghiệm của phương trình bậc 2 (ax^2 + bx + c = 0).",
    "hint": "1. Tính delta (Δ) = b^2 - 4ac.\n2. Nếu delta < 0, phương trình vô nghiệm.\n3. Nếu delta = 0, phương trình có nghiệm kép x = -b / (2a).\n4. Nếu delta > 0, phương trình có hai nghiệm phân biệt x1 = (-b - sqrt(delta)) / (2a) và x2 = (-b + sqrt(delta)) / (2a).\n5. Xuất kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import math\n\ndef solve_quadratic(a, b, c):\n    delta = b**2 - 4*a*c\n    if delta < 0:\n        return \"Phương trình vô nghiệm\"\n    elif delta == 0:\n        x = -b / (2*a)\n        return f\"Phương trình có nghiệm kép: x = {x}\"\n    else:\n        x1 = (-b - math.sqrt(delta)) / (2*a)\n        x2 = (-b + math.sqrt(delta)) / (2*a)\n        return f\"Phương trình có hai nghiệm phân biệt: x1 = {x1}, x2 = {x2}\"\n\n\n# Nhap a, b, c\na = float(input(\"Nhập a: \"))\nb = float(input(\"Nhập b: \"))\nc = float(input(\"Nhập c: \"))\n\nprint(solve_quadratic(a, b, c))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 143,
    "level": "Nhóm 141-150",
    "title": "143 - Viết chương trình để tìm nghiệm của hệ phương trình bậc nhất 2 ẩn số x & y",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tìm nghiệm của hệ phương trình bậc nhất 2 ẩn số x và y.",
    "hint": "1. Tính D = a1*b2 - a2*b1.\n2. Nếu D = 0, hệ phương trình có vô số nghiệm hoặc vô nghiệm.\n3. Nếu D ≠ 0, hệ phương trình có nghiệm duy nhất (x, y) = ((c1*b2 - c2*b1) / D, (a1*c2 - a2*c1) / D).\n4. Xuất kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def solve_linear_system(a1, b1, c1, a2, b2, c2):\n    D = a1*b2 - a2*b1\n    if D == 0:\n        return \"Hệ phương trình có vô số nghiệm hoặc vô nghiệm\"\n    else:\n        x = (c1*b2 - c2*b1) / D\n        y = (a1*c2 - a2*c1) / D\n        return f\"Hệ phương trình có nghiệm duy nhất: (x, y) = ({x}, {y})\"\n\n# Nhap a1, b1, c1, a2, b2, c2\na1 = float(input(\"Nhập a1: \"))\nb1 = float(input(\"Nhập b1: \"))\nc1 = float(input(\"Nhập c1: \"))\na2 = float(input(\"Nhập a2: \"))\nb2 = float(input(\"Nhập b2: \"))\nc2 = float(input(\"Nhập c2: \"))\n\nprint(solve_linear_system(a1, b1, c1, a2, b2, c2))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 144,
    "level": "Nhóm 141-150",
    "title": "144 - Viết chương trình để tìm các bộ ba Pythagorean nhỏ hơn 100 là 3 số nguyên liên tiếp hoặc 3 số chẵn liên tiếp",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tìm các bộ ba Pythagorean nhỏ hơn 100 là 3 số nguyên liên tiếp hoặc 3 số chẵn liên tiếp. Bộ ba Pythagorean là một tập hợp ba số nguyên dương a, b và c, sao cho a^2 + b^2 = c^2.",
    "hint": "1. Duyệt qua tất cả các bộ ba số nguyên liên tiếp hoặc số chẵn liên tiếp nhỏ hơn 100.\n2. Kiểm tra xem bộ ba số có phải là bộ ba Pythagorean không.\n3. Nếu có, thêm bộ ba số vào danh sách kết quả.\n4. Xuất danh sách kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def find_pythagorean_triplets():\n    triplets = []\n    for a in range(1, 98):\n        b, c = a + 1, a + 2  # 3 số liên tiếp\n        if a*a + b*b == c*c:\n            triplets.append((a, b, c))\n        b, c = a + 2, a + 4  # 3 số chẵn liên tiếp\n        if a*a + b*b == c*c:\n            triplets.append((a, b, c))\n    return triplets\n\nprint(find_pythagorean_triplets())",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 145,
    "level": "Nhóm 141-150",
    "title": "145 - Viết chương trình để tính lũy thừa của một số",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tính lũy thừa của một số.",
    "hint": "1. Sử dụng toán tử `**` hoặc hàm `pow` để tính lũy thừa của một số.\n2. Xuất kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def power(base, exponent):\n    return base ** exponent\n\n# Test\nprint(power(2, 3))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 146,
    "level": "Nhóm 141-150",
    "title": "146 - Viết chương trình để tính Tính căn bậc hai của một số nguyên dương x bằng thuật toán Babylonian",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tính căn bậc hai của một số nguyên dương x bằng thuật toán Babylonian. Sau đó, so sánh kết quả của chương trình với hàm căn bậc hai trong thư viện math.",
    "hint": "1. Khởi tạo giá trị ban đầu của `guess` là `x`.\n2. Trong khi `guess` chưa đủ gần với căn bậc hai của `x`, cập nhật `guess` bằng cách lấy trung bình cộng của `guess` và `x / guess`.\n3. Xuất kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import math\n\ndef babylonian_sqrt(x):\n    guess = x\n    while abs(guess * guess - x) > 1e-10:\n        guess = (guess + x / guess) / 2\n    return guess\n\n# Test\nx = 16\nprint(\"Babylonian method:\", babylonian_sqrt(x))\nprint(\"math.sqrt:\", math.sqrt(x))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 147,
    "level": "Nhóm 141-150",
    "title": "147 - Viết chương trình để kiểm tra một số có phải là số hoàn hảo không",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để kiểm tra một số có phải là số hoàn hảo không. Số hoàn hảo là số mà tổng các ước số (không kể chính nó) bằng chính nó. Trong câu trả lời này, chúng ta sẽ sử dụng thuật toán đệ quy.",
    "hint": "1. Tính tổng các ước số của `n` bằng cách sử dụng hàm đệ quy.\n2. Kiểm tra xem tổng có bằng `n` không.\n3. Xuất kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def sum_of_divisors(n, i=1, sum=0):\n    if i == n:\n        return sum\n    else:\n        if n % i == 0:\n            sum += i\n        return sum_of_divisors(n, i + 1, sum)\n\ndef is_perfect(n):\n    return sum_of_divisors(n) == n\n\n# Test\nprint(is_perfect(6))  # True\nprint(is_perfect(28))  # True\nprint(is_perfect(12))  # False",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 148,
    "level": "Nhóm 141-150",
    "title": "148 - Viết chương trình liệt kê, đếm và tính tổng các ước số của số nguyên dương n",
    "desc": "Viết một chương trình Python để liệt kê, đếm và tính tổng các ước số của một số nguyên dương n. Số n được nhập từ bàn phím.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def find_divisors(n):\n    divisors = [i for i in range(1, n+1) if n % i == 0]\n    return divisors, len(divisors), sum(divisors)\n\nn = int(input(\"Enter a positive integer: \"))\ndivisors, count, total = find_divisors(n)\nprint(f\"Divisors of {n}: {divisors}\")\nprint(f\"Number of divisors: {count}\")\nprint(f\"Sum of divisors: {total}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 149,
    "level": "Nhóm 141-150",
    "title": "149 - Viết chương trình để nhập vào một số nguyên dương n, phân tích n thành các thừa số nguyên tố",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để nhập vào một số nguyên dương n, sau đó phân tích n thành các thừa số nguyên tố.",
    "hint": "1. Nhập số nguyên dương n từ bàn phím.\n2. Duyệt qua tất cả các số nguyên tố từ 2 trở đi.\n3. Kiểm tra xem số nguyên tố đó có phải là thừa số nguyên tố của n không.\n4. Nếu có, thêm số đó vào danh sách thừa số nguyên tố và chia n cho số đó.\n5. Lặp lại bước 3 và 4 cho đến khi n không còn chia hết cho số nguyên tố đó.\n6. Xuất danh sách thừa số nguyên tố.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def prime_factors(n):\n    i = 2\n    factors = []\n    while i * i <= n:\n        if n % i:\n            i += 1\n        else:\n            n //= i\n            factors.append(i)\n    if n > 1:\n        factors.append(n)\n    return factors\n\nn = int(input(\"Enter a positive integer: \"))\nfactors = prime_factors(n)\nprint(f\"Prime factors of {n}: {factors}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 150,
    "level": "Nhóm 141-150",
    "title": "150 - Viết chương trình để tìm khoảng cách của 2 điểm A & B trong hệ tọa độ Oxy",
    "desc": "Bài tập yêu cầu bạn viết một chương trình Python để tìm khoảng cách giữa hai điểm A và B trong hệ tọa độ Oxy.",
    "hint": "1. Nhập tọa độ của hai điểm A và B.\n2. Tính khoảng cách giữa hai điểm A và B sử dụng công thức khoảng cách Euclidean.\n3. Xuất khoảng cách.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import math\n\ndef calculate_distance(point1, point2):\n    return math.sqrt((point1[0] - point2[0])**2 + (point1[1] - point2[1])**2)\n\npointA = (float(input(\"Enter x coordinate for point A: \")), float(input(\"Enter y coordinate for point A: \")))\npointB = (float(input(\"Enter x coordinate for point B: \")), float(input(\"Enter y coordinate for point B: \")))\n\ndistance = calculate_distance(pointA, pointB)\nprint(f\"The distance between point A and point B is: {distance}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 151,
    "level": "Nhóm 151-160",
    "title": "151 - Viết chương trình để tạo một cửa sổ GUI đơn giản",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo ra một cửa sổ GUI (Giao diện người dùng đồ họa) đơn giản, với tiêu đề cửa sổ là \"Fx Studio\".",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\n\nroot = tk.Tk()\nroot.title(\"Fx Studio\")\nroot.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 152,
    "level": "Nhóm 151-160",
    "title": "152 - Viết chương trình để thêm nút vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo ra một cửa sổ GUI với một nút. Khi nút được nhấn, một sự kiện sẽ được xử lý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\n\ndef handle_button_click():\n    print(\"Button clicked!\")\n\nroot = tk.Tk()\nbutton = tk.Button(root, text=\"Click me!\", command=handle_button_click)\nbutton.pack()\nroot.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 153,
    "level": "Nhóm 151-160",
    "title": "153 - Viết chương trình để thêm hộp văn bản vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo ra một cửa sổ GUI với một hộp văn bản và một nút. Khi nút được nhấn, văn bản trong hộp văn bản sẽ được xóa.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\n\ndef clear_text():\n    entry.delete(0, tk.END)\n\nroot = tk.Tk()\nentry = tk.Entry(root)\nentry.pack()\nbutton = tk.Button(root, text=\"Clear text\", command=clear_text)\nbutton.pack()\nroot.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 154,
    "level": "Nhóm 151-160",
    "title": "154 - Viết chương trình để thêm nhãn vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python sử dụng thư viện Tkinter để tạo giao diện người dùng (GUI). Cửa sổ GUI này có tiêu đề là \"Fx Studio\" và có một nhãn (label). Ngoài ra, còn có một nút bấm; khi nhấn vào nút này, nội dung của nhãn sẽ thay đổi.",
    "hint": "1. Tạo một cửa sổ GUI với tiêu đề \"Fx Studio\".\n2. Thêm một nhãn vào cửa sổ này.\n3. Thêm một nút vào cửa sổ.\n4. Viết hàm để thay đổi nội dung của nhãn khi nhấn vào nút.\n5. Liên kết nút với hàm thay đổi nội dung nhãn.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\n\ndef change_label_text():\n    label.config(text=\"Nội dung nhãn đã được thay đổi\")\n\n# Tạo cửa sổ chính\nwindow = tk.Tk()\nwindow.title(\"Fx Studio\")\n\n# Tạo nhãn\nlabel = tk.Label(window, text=\"Đây là nhãn ban đầu\")\nlabel.pack()\n\n# Tạo nút và liên kết với hàm change_label_text\nbutton = tk.Button(window, text=\"Nhấn để thay đổi nhãn\", command=change_label_text)\nbutton.pack()\n\n# Chạy vòng lặp chính của Tkinter\nwindow.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 155,
    "level": "Nhóm 151-160",
    "title": "155 - Viết chương trình để thêm menu vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python sử dụng thư viện Tkinter để tạo giao diện người dùng (GUI) với các yêu cầu sau:\n\n1. Cửa sổ có tiêu đề là \"Fx Studio\".\n2. Có một menu trong cửa sổ.\n3. Có một nhãn để hiển thị nội dung được chọn từ menu.",
    "hint": "1. Tạo một cửa sổ GUI với tiêu đề \"Fx Studio\".\n2. Thêm một nhãn vào cửa sổ này.\n3. Tạo một menu và các mục trong menu.\n4. Viết hàm để thay đổi nội dung của nhãn dựa trên mục menu được chọn.\n5. Liên kết các mục menu với hàm thay đổi nội dung nhãn.\n6. Thêm menu vào cửa sổ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\nfrom tkinter import Menu\n\ndef show_selected(option):\n    label.config(text=f\"Bạn đã chọn: {option}\")\n\n# Tạo cửa sổ chính\nwindow = tk.Tk()\nwindow.title(\"Fx Studio\")\n\n# Tạo nhãn\nlabel = tk.Label(window, text=\"Chọn một mục từ menu\")\nlabel.pack()\n\n# Tạo menu\nmenu_bar = Menu(window)\nwindow.config(menu=menu_bar)\n\n# Tạo menu chính\nmain_menu = Menu(menu_bar, tearoff=0)\nmenu_bar.add_cascade(label=\"Menu\", menu=main_menu)\n\n# Thêm các mục vào menu chính\nmain_menu.add_command(label=\"Tùy chọn 1\", command=lambda: show_selected(\"Tùy chọn 1\"))\nmain_menu.add_command(label=\"Tùy chọn 2\", command=lambda: show_selected(\"Tùy chọn 2\"))\nmain_menu.add_command(label=\"Tùy chọn 3\", command=lambda: show_selected(\"Tùy chọn 3\"))\n\n# Chạy vòng lặp chính của Tkinter\nwindow.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 156,
    "level": "Nhóm 151-160",
    "title": "156 - Viết chương trình để thêm hộp thoại thông báo vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python sử dụng thư viện Tkinter để tạo giao diện người dùng (GUI) với các yêu cầu sau:\n\n1. Cửa sổ có tiêu đề là \"Fx Studio\".\n2. Kích thước tối thiểu của cửa sổ là 500x400.\n3. Có một hộp thoại thông báo.\n4. Có một nút để xóa nội dung của hộp thoại.",
    "hint": "1. Tạo một cửa sổ GUI với tiêu đề \"Fx Studio\" và thiết lập kích thước tối thiểu.\n2. Thêm một hộp thoại thông báo vào cửa sổ.\n3. Thêm một nút vào cửa sổ để xóa nội dung của hộp thoại.\n4. Viết hàm để xóa nội dung của hộp thoại khi nhấn vào nút.\n5. Liên kết nút với hàm xóa nội dung hộp thoại.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\nfrom tkinter import messagebox\n\ndef clear_textbox():\n    textbox.delete(\"1.0\", tk.END)\n    messagebox.showinfo(\"Thông báo\", \"Nội dung đã được xóa\")\n\n# Tạo cửa sổ chính\nwindow = tk.Tk()\nwindow.title(\"Fx Studio\")\nwindow.minsize(500, 400)\n\n# Tạo hộp thoại thông báo (Text widget)\ntextbox = tk.Text(window, width=50, height=10)\ntextbox.pack(pady=20)\n\n# Tạo nút để xóa nội dung của hộp thoại\nclear_button = tk.Button(window, text=\"Xóa nội dung\", command=clear_textbox)\nclear_button.pack(pady=20)\n\n# Chạy vòng lặp chính của Tkinter\nwindow.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 157,
    "level": "Nhóm 151-160",
    "title": "157 - Viết chương trình để thêm hình ảnh vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python sử dụng thư viện Tkinter để tạo giao diện người dùng (GUI) với các yêu cầu sau:\n\n1. Cửa sổ có tiêu đề là \"Fx Studio\".\n2. Kích thước tối thiểu của cửa sổ là 400x400.\n3. Có một nút để mở hộp thoại chọn ảnh của hệ thống.\n4. Hiển thị ảnh đã chọn trong cửa sổ.",
    "hint": "1. Tạo một cửa sổ GUI với tiêu đề \"Fx Studio\" và thiết lập kích thước tối thiểu.\n2. Thêm một nút vào cửa sổ để mở hộp thoại chọn ảnh.\n3. Viết hàm để mở hộp thoại chọn ảnh và hiển thị ảnh trong cửa sổ.\n4. Liên kết nút với hàm mở hộp thoại chọn ảnh.\n5. Hiển thị ảnh đã chọn trong cửa sổ.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\nfrom tkinter import filedialog\nfrom PIL import Image, ImageTk\n\ndef open_image():\n    file_path = filedialog.askopenfilename(filetypes=[(\"Image files\", \"*.jpg *.jpeg *.png *.bmp *.gif\")])\n    if file_path:\n        load_image(file_path)\n\ndef load_image(file_path):\n    img = Image.open(file_path)\n    img = img.resize((400, 400), Image.LANCZOS)  # Resize image to fit the window\n    img_tk = ImageTk.PhotoImage(img)\n\n    if 'image_label' in globals():\n        image_label.config(image=img_tk)\n        image_label.image = img_tk\n    else:\n        global image_label\n        image_label = tk.Label(window, image=img_tk)\n        image_label.image = img_tk\n        image_label.pack()\n\n# Tạo cửa sổ chính\nwindow = tk.Tk()\nwindow.title(\"Fx Studio\")\nwindow.minsize(400, 400)\n\n# Tạo nút để mở hộp thoại chọn ảnh\nopen_button = tk.Button(window, text=\"Chọn ảnh\", command=open_image)\nopen_button.pack(pady=20)\n\n# Chạy vòng lặp chính của Tkinter\nwindow.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 158,
    "level": "Nhóm 151-160",
    "title": "158 - Viết chương trình để thêm bảng vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python sử dụng thư viện Tkinter để tạo giao diện người dùng (GUI) với các yêu cầu sau:\n\n1. Cửa sổ có tiêu đề là \"Fx Studio\".\n2. Kích thước tối thiểu của cửa sổ là 600x400.\n3. Thêm một bảng (table) vào cửa sổ.\n4. Có một nút để thêm dữ liệu ngẫu nhiên vào bảng.\n5. Nếu bảng có kích thước lớn hơn cửa sổ, cần có thanh cuộn để có thể xem nội dung.",
    "hint": "1. Tạo một cửa sổ GUI với tiêu đề \"Fx Studio\" và thiết lập kích thước tối thiểu.\n2. Thêm một bảng vào cửa sổ.\n3. Thêm một thanh cuộn cho bảng.\n4. Thêm một nút vào cửa sổ để thêm dữ liệu ngẫu nhiên vào bảng.\n5. Viết hàm để thêm dữ liệu ngẫu nhiên vào bảng khi nhấn nút.\n6. Liên kết nút với hàm thêm dữ liệu ngẫu nhiên.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\nfrom tkinter import ttk\nimport random\n\ndef add_random_data():\n    data = [str(random.randint(1, 100)) for _ in range(3)]\n    tree.insert(\"\", \"end\", values=data)\n\n# Tạo cửa sổ chính\nwindow = tk.Tk()\nwindow.title(\"Fx Studio\")\nwindow.minsize(600, 400)\n\n# Tạo frame để chứa bảng và thanh cuộn\nframe = tk.Frame(window)\nframe.pack(fill=\"both\", expand=True)\n\n# Tạo bảng (Treeview)\ncolumns = (\"col1\", \"col2\", \"col3\")\ntree = ttk.Treeview(frame, columns=columns, show=\"headings\")\ntree.heading(\"col1\", text=\"Column 1\")\ntree.heading(\"col2\", text=\"Column 2\")\ntree.heading(\"col3\", text=\"Column 3\")\n\n# Tạo thanh cuộn cho bảng\nscrollbar = ttk.Scrollbar(frame, orient=\"vertical\", command=tree.yview)\ntree.configure(yscrollcommand=scrollbar.set)\nscrollbar.pack(side=\"right\", fill=\"y\")\ntree.pack(fill=\"both\", expand=True)\n\n# Tạo nút để thêm dữ liệu ngẫu nhiên vào bảng\nadd_button = tk.Button(window, text=\"Thêm dữ liệu ngẫu nhiên\", command=add_random_data)\nadd_button.pack(pady=10)\n\n# Chạy vòng lặp chính của Tkinter\nwindow.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 159,
    "level": "Nhóm 151-160",
    "title": "159 - Viết chương trình để thêm đồ thị vào cửa sổ GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python sử dụng thư viện Tkinter để tạo giao diện người dùng (GUI) với các yêu cầu sau:\n\n1. Cửa sổ có tiêu đề là \"Fx Studio\".\n2. Kích thước tối thiểu của cửa sổ là 600x400.\n3. Thêm một đồ thị vào cửa sổ để hiển thị dữ liệu giả về nhiệt độ trung bình và lượng mưa trong 12 tháng của một năm.",
    "hint": "1. Tạo một cửa sổ GUI với tiêu đề \"Fx Studio\" và thiết lập kích thước tối thiểu.\n2. Thêm một đồ thị vào cửa sổ để hiển thị dữ liệu.\n3. Sử dụng thư viện Matplotlib để vẽ đồ thị.\n4. Nhúng đồ thị Matplotlib vào Tkinter.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\nfrom tkinter import ttk\nimport matplotlib.pyplot as plt\nfrom matplotlib.backends.backend_tkagg import FigureCanvasTkAgg\n\n# Dữ liệu giả về nhiệt độ và lượng mưa trong 12 tháng\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\", \"Jul\", \"Aug\", \"Sep\", \"Oct\", \"Nov\", \"Dec\"]\ntemperature = [5, 7, 12, 17, 20, 25, 30, 28, 22, 18, 10, 6]\nrainfall = [50, 40, 60, 80, 70, 50, 30, 40, 60, 80, 70, 50]\n\n# Tạo cửa sổ chính\nwindow = tk.Tk()\nwindow.title(\"Fx Studio\")\nwindow.minsize(600, 400)\n\n# Tạo figure và axes cho đồ thị\nfig, ax1 = plt.subplots()\n\n# Vẽ dữ liệu nhiệt độ và lượng mưa\nax1.plot(months, temperature, 'r-', label='Temperature (°C)')\nax1.set_xlabel('Month')\nax1.set_ylabel('Temperature (°C)', color='r')\nax2 = ax1.twinx()\nax2.plot(months, rainfall, 'b-', label='Rainfall (mm)')\nax2.set_ylabel('Rainfall (mm)', color='b')\n\n# Thêm legend\nax1.legend(loc='upper left')\nax2.legend(loc='upper right')\n\n# Tạo canvas để nhúng đồ thị vào Tkinter\ncanvas = FigureCanvasTkAgg(fig, master=window)\ncanvas.draw()\ncanvas.get_tk_widget().pack(fill=tk.BOTH, expand=True)\n\n# Chạy vòng lặp chính của Tkinter\nwindow.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 160,
    "level": "Nhóm 151-160",
    "title": "160 - Viết chương trình để tạo ứng dụng máy tính đơn giản với GUI",
    "desc": "Đề bài yêu cầu viết một chương trình Python sử dụng thư viện Tkinter để tạo một ứng dụng máy tính đơn giản với giao diện người dùng (GUI). Ứng dụng máy tính sẽ hỗ trợ các phép tính cơ bản như cộng, trừ, nhân, chia.",
    "hint": "1. Tạo một cửa sổ GUI với Tkinter.\n2. Thêm màn hình hiển thị kết quả.\n3. Thêm các nút cho các số từ 0 đến 9 và các phép toán (+, -, \\*, /).\n4. Thêm nút để tính toán kết quả (=) và nút để xóa (C).\n5. Viết hàm để xử lý các sự kiện nhấn nút và hiển thị kết quả trên màn hình.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import tkinter as tk\n\ndef click_button(item):\n    global expression\n    expression += str(item)\n    input_text.set(expression)\n\ndef clear():\n    global expression\n    expression = \"\"\n    input_text.set(\"\")\n\ndef calculate():\n    global expression\n    try:\n        result = str(eval(expression))\n        input_text.set(result)\n        expression = result\n    except Exception as e:\n        input_text.set(\"error\")\n        expression = \"\"\n\n# Khởi tạo cửa sổ chính\nwindow = tk.Tk()\nwindow.title(\"Máy tính đơn giản\")\nwindow.geometry(\"400x500\")\n\nexpression = \"\"\ninput_text = tk.StringVar()\n\n# Tạo khung cho màn hình hiển thị\ninput_frame = tk.Frame(window, width=400, height=50, bd=0, highlightbackground=\"black\", highlightcolor=\"black\", highlightthickness=2)\ninput_frame.pack(side=tk.TOP)\n\n# Tạo màn hình hiển thị\ninput_field = tk.Entry(input_frame, font=('arial', 18, 'bold'), textvariable=input_text, width=50, bg=\"#eee\", bd=0, justify=tk.RIGHT)\ninput_field.grid(row=0, column=0)\ninput_field.pack(ipady=10)\n\n# Tạo khung cho các nút\nbtns_frame = tk.Frame(window, width=400, height=450, bg=\"grey\")\nbtns_frame.pack()\n\n# Định nghĩa các nút\nbuttons = [\n    ('7', 1, 0), ('8', 1, 1), ('9', 1, 2),\n    ('4', 2, 0), ('5', 2, 1), ('6', 2, 2),\n    ('1', 3, 0), ('2', 3, 1), ('3', 3, 2), ('0', 4, 1),\n    ('+', 1, 3), ('-', 2, 3), ('*', 3, 3), ('/', 4, 3),\n    ('=', 4, 2), ('C', 4, 0),\n]\n\n# Thêm các nút vào khung\nfor (text, row, col) in buttons:\n    if text == \"=\":\n        btn = tk.Button(btns_frame, text=text, width=10, height=3, bd=0, bg=\"#eee\", cursor=\"hand2\", command=lambda: calculate())\n    elif text == \"C\":\n        btn = tk.Button(btns_frame, text=text, width=10, height=3, bd=0, bg=\"#f44336\", cursor=\"hand2\", command=lambda: clear())\n    else:\n        btn = tk.Button(btns_frame, text=text, width=10, height=3, bd=0, bg=\"#fff\", cursor=\"hand2\", command=lambda text=text: click_button(text))\n\n    btn.grid(row=row, column=col, padx=1, pady=1)\n\n# Chạy vòng lặp chính của Tkinter\nwindow.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 161,
    "level": "Nhóm 161-170",
    "title": "161 - Viết chương trình để quản lý danh sách học sinh",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý danh sách học sinh bằng Python, sử dụng hướng đối tượng để tạo các lớp học sinh. Chúng ta sẽ tạo lớp HọcSinh (Student) để biểu diễn các thuộc tính và phương thức của học sinh, đồng thời cung cấp các chức năng cơ bản như thêm, xóa, và hiển thị danh sách học sinh.",
    "hint": "1. Tạo lớp `HocSinh` với các thuộc tính như tên, tuổi, và lớp.\n2. Tạo lớp `QuanLyHocSinh` để quản lý danh sách các học sinh.\n3. Các phương thức chính bao gồm:\n   - Thêm học sinh mới vào danh sách.\n   - Xóa học sinh khỏi danh sách.\n   - Hiển thị danh sách học sinh.\n4. Cung cấp giao diện người dùng để nhập lệnh và quản lý danh sách học sinh.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HocSinh:\n    def __init__(self, ten, tuoi, lop):\n        self.ten = ten\n        self.tuoi = tuoi\n        self.lop = lop\n\n    def __str__(self):\n        return f\"Học sinh: {self.ten}, Tuổi: {self.tuoi}, Lớp: {self.lop}\"\n\nclass QuanLyHocSinh:\n    def __init__(self):\n        self.danh_sach_hoc_sinh = []\n\n    def them_hoc_sinh(self, hoc_sinh):\n        self.danh_sach_hoc_sinh.append(hoc_sinh)\n\n    def xoa_hoc_sinh(self, ten):\n        for hoc_sinh in self.danh_sach_hoc_sinh:\n            if hoc_sinh.ten == ten:\n                self.danh_sach_hoc_sinh.remove(hoc_sinh)\n                return True\n        return False\n\n    def hien_thi_danh_sach(self):\n        for hoc_sinh in self.danh_sach_hoc_sinh:\n            print(hoc_sinh)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 162,
    "level": "Nhóm 161-170",
    "title": "162 - Viết chương trình để quản lý thư viện sách",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý thư viện sách bằng Python, sử dụng hướng đối tượng để tạo các đối tượng cơ bản như sách, người mượn sách và quản lý thư viện. Chúng ta sẽ tạo các lớp tương ứng để biểu diễn các thuộc tính và phương thức của từng đối tượng, đồng thời cung cấp các chức năng cơ bản như thêm sách, thêm người mượn, mượn sách, trả sách và hiển thị danh sách sách và người mượn.",
    "hint": "1. Tạo lớp `Sach` với các thuộc tính như tiêu đề, tác giả và trạng thái (đã mượn/chưa mượn).\n2. Tạo lớp `NguoiMuon` với các thuộc tính như tên và danh sách sách đã mượn.\n3. Tạo lớp `QuanLyThuVien` để quản lý danh sách các sách và người mượn.\n4. Các phương thức chính bao gồm:\n   - Thêm sách mới vào thư viện.\n   - Thêm người mượn mới.\n   - Mượn sách.\n   - Trả sách.\n   - Hiển thị danh sách sách.\n   - Hiển thị danh sách người mượn.\n5. Cung cấp giao diện người dùng để nhập lệnh và quản lý thư viện.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class Sach:\n    def __init__(self, tieu_de, tac_gia):\n        self.tieu_de = tieu_de\n        self.tac_gia = tac_gia\n        self.da_muon = False\n\n    def __str__(self):\n        trang_thai = \"Đã mượn\" if self.da_muon else \"Chưa mượn\"\n        return f\"Sách: {self.tieu_de}, Tác giả: {self.tac_gia}, Trạng thái: {trang_thai}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 163,
    "level": "Nhóm 161-170",
    "title": "163 - Viết chương trình để quản lý cửa hàng bán lẻ",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý cửa hàng bán lẻ bằng Python, sử dụng hướng đối tượng để tạo các đối tượng cơ bản như hàng hóa, đơn hàng và quản lý cửa hàng. Chúng ta sẽ tạo các lớp tương ứng để biểu diễn các thuộc tính và phương thức của từng đối tượng, đồng thời cung cấp các chức năng cơ bản như thêm hàng hóa, tạo đơn hàng, tính tổng tiền đơn hàng và hiển thị danh sách hàng hóa và đơn hàng.",
    "hint": "1. Tạo lớp `HangHoa` với các thuộc tính như tên, giá và số lượng tồn kho.\n2. Tạo lớp `DonHang` với các thuộc tính như danh sách hàng hóa và tổng tiền.\n3. Tạo lớp `QuanLyCuaHang` để quản lý danh sách hàng hóa và đơn hàng.\n4. Các phương thức chính bao gồm:\n   - Thêm hàng hóa mới vào cửa hàng.\n   - Tạo đơn hàng mới.\n   - Tính tổng tiền đơn hàng.\n   - Hiển thị danh sách hàng hóa.\n   - Hiển thị danh sách đơn hàng.\n5. Cung cấp giao diện người dùng để nhập lệnh và quản lý cửa hàng.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HangHoa:\n    def __init__(self, ten, gia, so_luong):\n        self.ten = ten\n        self.gia = gia\n        self.so_luong = so_luong\n\n    def __str__(self):\n        return f\"Hàng hóa: {self.ten}, Giá: {self.gia}, Số lượng tồn kho: {self.so_luong}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 164,
    "level": "Nhóm 161-170",
    "title": "164 - Viết chương trình để quản lý kho hàng",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý kho hàng bằng Python, sử dụng hướng đối tượng để tạo các đối tượng cơ bản như hàng hóa, nhập hàng, xuất hàng và quản lý kho hàng. Chúng ta sẽ tạo các lớp tương ứng để biểu diễn các thuộc tính và phương thức của từng đối tượng, đồng thời cung cấp các chức năng cơ bản như thêm hàng hóa, nhập hàng, xuất hàng và hiển thị danh sách hàng hóa.",
    "hint": "1. Tạo lớp `HangHoa` với các thuộc tính như tên, giá và số lượng tồn kho.\n2. Tạo lớp `QuanLyKho` để quản lý danh sách hàng hóa và các hoạt động nhập, xuất hàng.\n3. Các phương thức chính bao gồm:\n   - Thêm hàng hóa mới vào kho.\n   - Nhập hàng (tăng số lượng tồn kho).\n   - Xuất hàng (giảm số lượng tồn kho).\n   - Hiển thị danh sách hàng hóa.\n4. Cung cấp giao diện người dùng để nhập lệnh và quản lý kho hàng.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class HangHoa:\n    def __init__(self, ten, gia, so_luong):\n        self.ten = ten\n        self.gia = gia\n        self.so_luong = so_luong\n\n    def __str__(self):\n        return f\"Hàng hóa: {self.ten}, Giá: {self.gia}, Số lượng tồn kho: {self.so_luong}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 165,
    "level": "Nhóm 161-170",
    "title": "165 - Viết chương trình để quản lý nhân viên",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý nhân viên bằng Python, sử dụng hướng đối tượng để tạo các đối tượng cơ bản như nhân viên, phòng ban và quản lý. Chúng ta sẽ tạo các lớp tương ứng để biểu diễn các thuộc tính và phương thức của từng đối tượng, đồng thời cung cấp các chức năng cơ bản như thêm nhân viên, thêm phòng ban, gán nhân viên vào phòng ban, hiển thị danh sách nhân viên và phòng ban.",
    "hint": "1. Tạo lớp `NhanVien` với các thuộc tính như tên, tuổi, vị trí và phòng ban.\n2. Tạo lớp `PhongBan` với các thuộc tính như tên và danh sách nhân viên.\n3. Tạo lớp `QuanLyNhanSu` để quản lý danh sách nhân viên và phòng ban.\n4. Các phương thức chính bao gồm:\n   - Thêm nhân viên mới vào hệ thống.\n   - Thêm phòng ban mới vào hệ thống.\n   - Gán nhân viên vào phòng ban.\n   - Hiển thị danh sách nhân viên.\n   - Hiển thị danh sách phòng ban.\n5. Cung cấp giao diện người dùng để nhập lệnh và quản lý nhân viên, phòng ban.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class NhanVien:\n    def __init__(self, ten, tuoi, vi_tri):\n        self.ten = ten\n        self.tuoi = tuoi\n        self.vi_tri = vi_tri\n        self.phong_ban = None\n\n    def __str__(self):\n        phong_ban = self.phong_ban.ten if self.phong_ban else \"Chưa có\"\n        return f\"Nhân viên: {self.ten}, Tuổi: {self.tuoi}, Vị trí: {self.vi_tri}, Phòng ban: {phong_ban}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 166,
    "level": "Nhóm 161-170",
    "title": "166 - Viết chương trình để quản lý lịch học",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý lịch học bằng Python, sử dụng hướng đối tượng để tạo các đối tượng cơ bản như môn học, lớp học và lịch học. Chúng ta sẽ tạo các lớp tương ứng để biểu diễn các thuộc tính và phương thức của từng đối tượng, đồng thời cung cấp các chức năng cơ bản như thêm môn học, tạo lớp học, sắp xếp lịch học và hiển thị lịch học.",
    "hint": "1. Tạo lớp `MonHoc` với các thuộc tính như tên môn học và mã môn học.\n2. Tạo lớp `LopHoc` với các thuộc tính như môn học, thời gian học và phòng học.\n3. Tạo lớp `QuanLyLichHoc` để quản lý danh sách môn học và lớp học.\n4. Các phương thức chính bao gồm:\n   - Thêm môn học mới.\n   - Tạo lớp học mới.\n   - Sắp xếp lịch học.\n   - Hiển thị lịch học.\n5. Cung cấp giao diện người dùng để nhập lệnh và quản lý lịch học.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class MonHoc:\n    def __init__(self, ten, ma_mon_hoc):\n        self.ten = ten\n        self.ma_mon_hoc = ma_mon_hoc\n\n    def __str__(self):\n        return f\"Môn học: {self.ten}, Mã môn học: {self.ma_mon_hoc}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 167,
    "level": "Nhóm 161-170",
    "title": "167 - Viết chương trình để quản lý điểm thi",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý điểm thi của sinh viên theo từng kỳ thi bằng Python, sử dụng hướng đối tượng để tạo các đối tượng cơ bản như sinh viên, môn học, kỳ thi, và quản lý điểm thi. Chúng ta sẽ tạo các lớp tương ứng để biểu diễn các thuộc tính và phương thức của từng đối tượng, đồng thời cung cấp các chức năng cơ bản như thêm sinh viên, thêm môn học, thêm kỳ thi, ghi điểm, và hiển thị điểm thi của sinh viên theo từng kỳ thi.",
    "hint": "1. Tạo lớp `SinhVien` với các thuộc tính như tên, mã sinh viên.\n2. Tạo lớp `MonHoc` với các thuộc tính như tên môn học và mã môn học.\n3. Tạo lớp `KyThi` với các thuộc tính như tên kỳ thi và mã kỳ thi.\n4. Tạo lớp `DiemThi` để lưu thông tin điểm thi của từng sinh viên cho từng môn học trong từng kỳ thi.\n5. Tạo lớp `QuanLyDiemThi` để quản lý danh sách sinh viên, môn học, kỳ thi, và điểm thi.\n6. Các phương thức chính bao gồm:\n   - Thêm sinh viên mới.\n   - Thêm môn học mới.\n   - Thêm kỳ thi mới.\n   - Ghi điểm thi.\n   - Hiển thị điểm thi của từng sinh viên theo từng kỳ thi.\n7. Cung cấp giao diện người dùng để nhập lệnh và quản lý điểm thi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class SinhVien:\n    def __init__(self, ten, ma_sv):\n        self.ten = ten\n        self.ma_sv = ma_sv\n\n    def __str__(self):\n        return f\"Sinh viên: {self.ten}, Mã sinh viên: {self.ma_sv}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 168,
    "level": "Nhóm 161-170",
    "title": "168 - Viết chương trình để quản lý thông tin cá nhân",
    "desc": "Đề bài yêu cầu viết một chương trình quản lý thông tin cá nhân bằng Python, sử dụng hướng đối tượng để tạo các đối tượng cơ bản như thông tin cá nhân và quản lý thông tin cá nhân. Chúng ta sẽ tạo các lớp tương ứng để biểu diễn các thuộc tính và phương thức của từng đối tượng, đồng thời cung cấp các chức năng cơ bản như thêm thông tin cá nhân, cập nhật thông tin cá nhân, và hiển thị thông tin cá nhân.",
    "hint": "1. Tạo lớp `ThongTinCaNhan` với các thuộc tính như tên, tuổi, địa chỉ, số điện thoại, và email.\n2. Tạo lớp `QuanLyThongTinCaNhan` để quản lý danh sách thông tin cá nhân.\n3. Các phương thức chính bao gồm:\n   - Thêm thông tin cá nhân mới.\n   - Cập nhật thông tin cá nhân.\n   - Hiển thị thông tin cá nhân.\n4. Cung cấp giao diện người dùng để nhập lệnh và quản lý thông tin cá nhân.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class ThongTinCaNhan:\n    def __init__(self, ten, tuoi, dia_chi, so_dien_thoai, email):\n        self.ten = ten\n        self.tuoi = tuoi\n        self.dia_chi = dia_chi\n        self.so_dien_thoai = so_dien_thoai\n        self.email = email\n\n    def cap_nhat(self, ten=None, tuoi=None, dia_chi=None, so_dien_thoai=None, email=None):\n        if ten is not None:\n            self.ten = ten\n        if tuoi is not None:\n            self.tuoi = tuoi\n        if dia_chi is not None:\n            self.dia_chi = dia_chi\n        if so_dien_thoai is not None:\n            self.so_dien_thoai = so_dien_thoai\n        if email is not None:\n            self.email = email\n\n    def __str__(self):\n        return (f\"Tên: {self.ten}, Tuổi: {self.tuoi}, Địa chỉ: {self.dia_chi}, \"\n                f\"Số điện thoại: {self.so_dien_thoai}, Email: {self.email}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 169,
    "level": "Nhóm 161-170",
    "title": "169 - Viết chương trình để quản lý thu chi cá nhân",
    "desc": "Đề bài yêu cầu viết một chương trình để quản lý thu chi cá nhân theo từng tháng bằng Python. Chúng ta sẽ sử dụng hướng đối tượng để tạo các đối tượng cơ bản như giao dịch (thu/chi) và quản lý thu chi.",
    "hint": "1. Tạo lớp `GiaoDich` với các thuộc tính như số tiền, loại giao dịch (thu/chi), và mô tả.\n2. Tạo lớp `Thang` để biểu diễn thông tin thu chi của mỗi tháng.\n3. Tạo lớp `QuanLyThuChi` để quản lý danh sách các tháng và các giao dịch.\n4. Các phương thức chính bao gồm:\n   - Thêm giao dịch mới cho mỗi tháng.\n   - Hiển thị thông tin thu chi của mỗi tháng.\n5. Cung cấp giao diện người dùng để nhập lệnh và quản lý thu chi.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class GiaoDich:\n    def __init__(self, so_tien, loai, mo_ta):\n        self.so_tien = so_tien\n        self.loai = loai\n        self.mo_ta = mo_ta\n\n    def __str__(self):\n        return f\"Số tiền: {self.so_tien}, Loại: {self.loai}, Mô tả: {self.mo_ta}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 170,
    "level": "Nhóm 161-170",
    "title": "170 - Viết chương trình để quản lý công việc hàng ngày",
    "desc": "Đề bài yêu cầu viết một chương trình để quản lý công việc hàng ngày bằng Python. Chương trình này sẽ cho phép người dùng thêm, chỉnh sửa, xóa và hiển thị các công việc trong một ngày cụ thể.",
    "hint": "1. Tạo lớp `CongViec` với các thuộc tính như tên công việc, mô tả và trạng thái (hoàn thành/chưa hoàn thành).\n2. Tạo lớp `QuanLyCongViec` để quản lý danh sách các công việc.\n3. Các phương thức chính bao gồm:\n   - Thêm công việc mới.\n   - Chỉnh sửa công việc.\n   - Xóa công việc.\n   - Hiển thị danh sách công việc.\n4. Cung cấp giao diện người dùng để nhập lệnh và quản lý công việc hàng ngày.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class CongViec:\n    def __init__(self, ten, mo_ta, hoan_thanh=False):\n        self.ten = ten\n        self.mo_ta = mo_ta\n        self.hoan_thanh = hoan_thanh\n\n    def cap_nhat(self, ten=None, mo_ta=None, hoan_thanh=None):\n        if ten is not None:\n            self.ten = ten\n        if mo_ta is not None:\n            self.mo_ta = mo_ta\n        if hoan_thanh is not None:\n            self.hoan_thanh = hoan_thanh\n\n    def __str__(self):\n        trang_thai = \"Hoàn thành\" if self.hoan_thanh else \"Chưa hoàn thành\"\n        return f\"Tên công việc: {self.ten}, Mô tả: {self.mo_ta}, Trạng thái: {trang_thai}\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 171,
    "level": "Nhóm 171-180",
    "title": "171 - Viết chương trình Python để tạo một decorator đơn giản",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một decorator đơn giản. Decorator là một hàm dùng để bổ sung thêm chức năng cho một hàm khác mà không thay đổi mã nguồn của hàm đó. Decorator thường được sử dụng để xử lý logic trước và sau khi một hàm được thực thi.",
    "hint": "1. Định nghĩa decorator.\n2. Trong decorator, định nghĩa một hàm lồng bên trong để bổ sung thêm chức năng cho hàm gốc.\n3. Trả về hàm đã được bổ sung chức năng.\n4. Áp dụng decorator lên một hàm cụ thể và kiểm tra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def my_decorator(func):\n    def wrapper():\n        print(\"Something is happening before the function is called.\")\n        func()\n        print(\"Something is happening after the function is called.\")\n    return wrapper\n\n@my_decorator\ndef say_hello():\n    print(\"Hello!\")\n\n# Calling the decorated function\nsay_hello()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 172,
    "level": "Nhóm 171-180",
    "title": "172 - Viết chương trình để tạo một decorator chấp nhận đối số",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một decorator có thể chấp nhận đối số. Decorator này sẽ không chỉ bổ sung thêm chức năng cho hàm mà còn có thể thay đổi hành vi của hàm dựa trên các đối số được cung cấp cho decorator.",
    "hint": "1. Định nghĩa một decorator chính có thể chấp nhận đối số.\n2. Trong decorator chính, định nghĩa một decorator phụ để bổ sung chức năng cho hàm gốc.\n3. Trong decorator phụ, định nghĩa một hàm lồng bên trong để thực hiện chức năng bổ sung.\n4. Trả về hàm đã được bổ sung chức năng.\n5. Áp dụng decorator có đối số lên một hàm cụ thể và kiểm tra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def repeat(n):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            for _ in range(n):\n                func(*args, **kwargs)\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef say_hello():\n    print(\"Hello!\")\n\n# Calling the decorated function\nsay_hello()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 173,
    "level": "Nhóm 171-180",
    "title": "173 - Viết chương trình để tạo một decorator với nhiều hàm trả về",
    "desc": "Đề bài yêu cầu chúng ta viết một decorator trong Python có thể trả về nhiều hàm khác nhau dựa trên một số điều kiện.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def route(path):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            if path == \"/home\":\n                return home(*args, **kwargs)\n            elif path == \"/about\":\n                return about(*args, **kwargs)\n            else:\n                return func(*args, **kwargs)\n        return wrapper\n    return decorator\n\ndef home(name):\n    return f\"Welcome to the home page, {name}!\"\n\ndef about(name):\n    return f\"This is the about page. Nice to meet you, {name}!\"\n\n@route(\"/home\")\ndef greet(name):\n    return f\"Hello, {name}!\"\n\nprint(greet(\"John\"))  # Output: Welcome to the home page, John!",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 174,
    "level": "Nhóm 171-180",
    "title": "174 - Viết chương trình để tạo một decorator gọi một hàm nhiều lần",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một decorator có thể gọi một hàm nhiều lần. Decorator này sẽ nhận vào một đối số để xác định số lần gọi hàm và sau đó thực hiện việc gọi hàm đó đúng số lần đã được chỉ định.",
    "hint": "1. Định nghĩa một decorator để gọi hàm nhiều lần.\n2. Trong decorator, định nghĩa một hàm lồng bên trong để thực hiện việc gọi hàm nhiều lần.\n3. Trả về hàm đã được bổ sung chức năng.\n4. Áp dụng decorator lên một hàm cụ thể và kiểm tra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def repeat(n):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            for _ in range(n):\n                func(*args, **kwargs)\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef say_hello():\n    print(\"Hello!\")\n\n# Calling the decorated function\nsay_hello()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 175,
    "level": "Nhóm 171-180",
    "title": "175 - Viết chương trình để tạo một decorator sửa đổi giá trị trả về của một hàm",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một decorator có thể sửa đổi giá trị trả về của một hàm. Decorator này sẽ nhận vào một hàm và thay đổi giá trị trả về của hàm đó theo một cách nào đó.",
    "hint": "1. Định nghĩa một decorator để sửa đổi giá trị trả về của hàm.\n2. Trong decorator, định nghĩa một hàm lồng bên trong để thực hiện việc sửa đổi giá trị trả về.\n3. Trả về hàm đã được bổ sung chức năng.\n4. Áp dụng decorator lên một hàm cụ thể và kiểm tra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def modify_return_value_decorator(func):\n    def wrapper(*args, **kwargs):\n        # Gọi hàm gốc và lấy giá trị trả về\n        result = func(*args, **kwargs)\n        # Sửa đổi giá trị trả về\n        modified_result = result * 2  # Ví dụ: nhân đôi giá trị trả về\n        return modified_result\n    return wrapper\n\n@modify_return_value_decorator\ndef get_number():\n    return 5\n\n# Calling the decorated function\nprint(get_number())",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 176,
    "level": "Nhóm 171-180",
    "title": "176 - Viết chương trình để tạo một decorator kiểm tra thời gian thực thi của một hàm",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một decorator có thể kiểm tra thời gian thực thi của một hàm. Decorator này sẽ đo thời gian từ khi hàm bắt đầu cho đến khi kết thúc và in ra thời gian thực thi đó.",
    "hint": "1. Định nghĩa một decorator để đo thời gian thực thi của hàm.\n2. Trong decorator, định nghĩa một hàm lồng bên trong để thực hiện việc đo thời gian thực thi.\n3. Sử dụng `time` module để đo thời gian bắt đầu và kết thúc thực thi hàm.\n4. Trả về hàm đã được bổ sung chức năng.\n5. Áp dụng decorator lên một hàm cụ thể và kiểm tra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import time\n\ndef timing_decorator(func):\n    def wrapper(*args, **kwargs):\n        start_time = time.time()  # Lấy thời gian bắt đầu\n        result = func(*args, **kwargs)  # Gọi hàm gốc\n        end_time = time.time()  # Lấy thời gian kết thúc\n        execution_time = end_time - start_time  # Tính toán thời gian thực thi\n        print(f\"Function {func.__name__} took {execution_time:.6f} seconds to execute\")\n        return result\n    return wrapper\n\n@timing_decorator\ndef example_function():\n    time.sleep(2)  # Giả lập một công việc tốn thời gian\n    return \"Function execution complete\"\n\n# Calling the decorated function\nprint(example_function())",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 177,
    "level": "Nhóm 171-180",
    "title": "177 - Viết chương trình để tạo một decorator giới hạn số lần gọi một hàm",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một decorator có thể giới hạn số lần gọi một hàm. Decorator này sẽ đếm số lần hàm được gọi và ngăn không cho hàm đó được gọi quá số lần đã chỉ định.",
    "hint": "1. Định nghĩa một decorator để giới hạn số lần gọi của hàm.\n2. Trong decorator, định nghĩa một hàm lồng bên trong để đếm số lần gọi hàm.\n3. Sử dụng biến đếm để theo dõi số lần gọi hàm.\n4. Nếu số lần gọi vượt quá giới hạn, không gọi hàm nữa và có thể in ra thông báo.\n5. Trả về hàm đã được bổ sung chức năng.\n6. Áp dụng decorator lên một hàm cụ thể và kiểm tra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def limit_calls(max_calls):\n    def decorator(func):\n        func._call_count = 0  # Biến đếm số lần gọi hàm\n\n        def wrapper(*args, **kwargs):\n            if func._call_count >= max_calls:\n                print(f\"Function {func.__name__} has reached its call limit.\")\n                return None\n            func._call_count += 1\n            return func(*args, **kwargs)\n\n        return wrapper\n\n    return decorator\n\n@limit_calls(3)\ndef example_function():\n    print(\"Function is called.\")\n\n# Calling the decorated function multiple times\nexample_function()\nexample_function()\nexample_function()\nexample_function()  # This call should not execute the function",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 178,
    "level": "Nhóm 171-180",
    "title": "178 - Viết chương trình để tạo một decorator chuyển đổi giá trị trả về thành một kiểu dữ liệu khác",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một decorator có thể chuyển đổi giá trị trả về của một hàm thành một kiểu dữ liệu khác. Decorator này sẽ nhận vào một hàm và chuyển đổi giá trị trả về của hàm đó thành kiểu dữ liệu đã chỉ định.",
    "hint": "1. Định nghĩa một decorator để chuyển đổi giá trị trả về của hàm.\n2. Trong decorator, định nghĩa một hàm lồng bên trong để thực hiện việc chuyển đổi giá trị trả về.\n3. Trả về hàm đã được bổ sung chức năng.\n4. Áp dụng decorator lên một hàm cụ thể và kiểm tra kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def convert_return_type(target_type):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            result = func(*args, **kwargs)  # Gọi hàm gốc\n            try:\n                converted_result = target_type(result)  # Chuyển đổi giá trị trả về\n                return converted_result\n            except (ValueError, TypeError) as e:\n                print(f\"Conversion error: {e}\")\n                return result  # Trả về giá trị gốc nếu chuyển đổi thất bại\n        return wrapper\n    return decorator\n\n@convert_return_type(str)\ndef example_function():\n    return 123\n\n@convert_return_type(list)\ndef example_function_list():\n    return 'abc'\n\n# Calling the decorated functions\nprint(example_function())  # Kết quả sẽ là chuỗi \"123\"\nprint(example_function_list())  # Kết quả sẽ là list ['a', 'b', 'c']",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 179,
    "level": "Nhóm 171-180",
    "title": "179 - Viết chương trình để tạo một decorator nhận một đối số từ bên ngoài",
    "desc": "Đề bài yêu cầu chúng ta viết một decorator trong Python nhận một đối số từ bên ngoài.",
    "hint": "1. Định nghĩa decorator nhận đối số từ bên ngoài.\n2. Trong decorator, định nghĩa một hàm bên trong nhận hàm cần modify.\n3. Trong hàm bên trong, định nghĩa một hàm wrapper để thực hiện việc modify hàm.\n4. Trả về hàm wrapper.\n5. Sử dụng decorator cho hàm cần modify.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def multiply(n):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            return n * func(*args, **kwargs)\n        return wrapper\n    return decorator\n\n@multiply(3)\ndef add(a, b):\n    return a + b\n\nprint(add(1, 2))  # Output: 9",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 180,
    "level": "Nhóm 171-180",
    "title": "180 - Viết chương trình để tạo một decorator sử dụng hàm generator",
    "desc": "Đề bài yêu cầu chúng ta viết một decorator trong Python sử dụng hàm generator.",
    "hint": "1. Định nghĩa decorator.\n2. Trong decorator, định nghĩa một hàm bên trong nhận hàm cần modify.\n3. Trong hàm bên trong, định nghĩa một hàm generator để thực hiện việc modify hàm.\n4. Trả về hàm generator.\n5. Sử dụng decorator cho hàm cần modify.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def generator_decorator(func):\n    def inner(*args, **kwargs):\n        yield from func(*args, **kwargs)\n    return inner\n\n@generator_decorator\ndef count_up_to(n):\n    return (i for i in range(1, n+1))\n\nfor num in count_up_to(5):\n    print(num)  # Output: 1, 2, 3, 4, 5",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 181,
    "level": "Nhóm 181-190",
    "title": "181 - Viết chương trình để tạo một iterator từ một list",
    "desc": "Đề bài yêu cầu chúng ta viết một chương trình bằng Python để tạo một iterator từ một danh sách (list). Iterator là một đối tượng trong Python cho phép duyệt qua các phần tử của một collection (như list) một cách tuần tự.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa một danh sách\nmy_list = [1, 2, 3, 4, 5]\n\n# Tạo một iterator từ danh sách\nmy_iterator = iter(my_list)\n\n# Sử dụng vòng lặp để duyệt qua các phần tử của iterator\nwhile True:\n    try:\n        # Lấy phần tử tiếp theo từ iterator\n        element = next(my_iterator)\n        print(element)\n    except StopIteration:\n        # Nếu không còn phần tử nào trong iterator thì thoát khỏi vòng lặp\n        break",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 182,
    "level": "Nhóm 181-190",
    "title": "182 - Viết chương trình để tạo một iterator từ một tuple",
    "desc": "Đề bài yêu cầu viết một chương trình để tạo một iterator từ một tuple và sử dụng vòng lặp `for` để duyệt qua các phần tử của tuple.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa một tuple\nmy_tuple = (10, 20, 30, 40, 50)\n\n# Tạo một iterator từ tuple\nmy_iterator = iter(my_tuple)\n\n# Sử dụng vòng lặp for để duyệt qua các phần tử của iterator\nfor element in my_iterator:\n    print(element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 183,
    "level": "Nhóm 181-190",
    "title": "183 - Viết chương trình để tạo một iterator từ một chuỗi",
    "desc": "Đề bài yêu cầu viết một chương trình để tạo một iterator từ một chuỗi (string) và duyệt qua các phần tử của chuỗi đó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa một chuỗi\nmy_string = \"Hello, World!\"\n\n# Tạo một iterator từ chuỗi\nmy_iterator = iter(my_string)\n\n# Sử dụng vòng lặp for để duyệt qua các phần tử của iterator\nfor character in my_iterator:\n    print(character)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 184,
    "level": "Nhóm 181-190",
    "title": "184 - Viết chương trình để lặp qua một iterator",
    "desc": "Đề bài yêu cầu viết một chương trình để lặp qua một iterator và bổ sung các cách lặp khác ngoài việc sử dụng hàm `next()`. Iterator là một đối tượng trong Python cho phép duyệt qua các phần tử của một collection (như list, tuple, string) một cách tuần tự.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa một danh sách\nmy_collection = [1, 2, 3, 4, 5]\n\n# Tạo một iterator từ danh sách\nmy_iterator = iter(my_collection)\n\n# Phương pháp 1: Sử dụng vòng lặp for\nprint(\"Using for loop:\")\nfor element in my_iterator:\n    print(element)\n\n# Reset lại iterator cho các phương pháp khác\nmy_iterator = iter(my_collection)\n\n# Phương pháp 2: Sử dụng list comprehension\nprint(\"\\nUsing list comprehension:\")\nelements = [element for element in my_iterator]\nprint(elements)\n\n# Reset lại iterator cho các phương pháp khác\nmy_iterator = iter(my_collection)\n\n# Phương pháp 3: Sử dụng hàm list() để chuyển iterator thành list\nprint(\"\\nUsing list() function:\")\nelements = list(my_iterator)\nprint(elements)\n\n# Reset lại iterator cho các phương pháp khác\nmy_iterator = iter(my_collection)\n\n# Phương pháp 4: Sử dụng hàm itertools.islice() để lặp qua các phần tử\nimport itertools\nprint(\"\\nUsing itertools.islice():\")\nfor element in itertools.islice(my_iterator, 0, None):\n    print(element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 185,
    "level": "Nhóm 181-190",
    "title": "185 - Viết chương trình để sử dụng hàm next() để truy cập các phần tử của một iterator",
    "desc": "Đề bài yêu cầu viết một chương trình để sử dụng hàm `next()` để truy cập các phần tử của một iterator. Hàm `next()` sẽ lấy phần tử tiếp theo từ iterator và ném ra ngoại lệ `StopIteration` khi không còn phần tử nào để truy cập.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Định nghĩa một danh sách\nmy_collection = [1, 2, 3, 4, 5]\n\n# Tạo một iterator từ danh sách\nmy_iterator = iter(my_collection)\n\n# Sử dụng vòng lặp while và hàm next() để duyệt qua các phần tử của iterator\nwhile True:\n    try:\n        # Lấy phần tử tiếp theo từ iterator\n        element = next(my_iterator)\n        print(element)\n    except StopIteration:\n        # Nếu không còn phần tử nào trong iterator thì thoát khỏi vòng lặp\n        break",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 186,
    "level": "Nhóm 181-190",
    "title": "186 - Viết chương trình để tạo một iterator tùy chỉnh",
    "desc": "Đề bài yêu cầu viết một chương trình để tạo một iterator tùy chỉnh. Điều này có nghĩa là chúng ta sẽ định nghĩa một lớp của riêng mình để thực hiện các phương thức cần thiết để trở thành một iterator trong Python (`__iter__` và `__next__`).",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class CustomIterator:\n    def __init__(self, data):\n        self.data = data\n        self.index = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.index < len(self.data):\n            result = self.data[self.index]\n            self.index += 1\n            return result\n        else:\n            raise StopIteration\n\n# Sử dụng iterator tùy chỉnh với một danh sách\nmy_data = [10, 20, 30, 40, 50]\nmy_iterator = CustomIterator(my_data)\n\n# Duyệt qua các phần tử của iterator tùy chỉnh bằng vòng lặp for\nfor element in my_iterator:\n    print(element)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 187,
    "level": "Nhóm 181-190",
    "title": "187 - Viết chương trình để sử dụng itertools để tạo ra một permutation",
    "desc": "Đề bài yêu cầu viết một chương trình để sử dụng thư viện `itertools` của Python để tạo ra một permutation. Permutation là một **hoán vị** của các phần tử trong một collection.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import itertools\n\n# Định nghĩa một danh sách\nmy_list = [1, 2, 3]\n\n# Tạo ra các permutation từ danh sách\npermutations = itertools.permutations(my_list)\n\n# Duyệt qua các permutation và in ra từng hoán vị\nfor perm in permutations:\n    print(perm)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 188,
    "level": "Nhóm 181-190",
    "title": "188 - Viết chương trình để sử dụng itertools để tạo ra một combination",
    "desc": "Đề bài yêu cầu viết một chương trình để sử dụng thư viện `itertools` của Python để tạo ra các combination. Combination là các tổ hợp của các phần tử trong một collection mà không quan tâm đến thứ tự.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import itertools\n\n# Định nghĩa một danh sách\nmy_list = [1, 2, 3, 4]\n\n# Định nghĩa độ dài của tổ hợp\nr = 2\n\n# Tạo ra các combination từ danh sách\ncombinations = itertools.combinations(my_list, r)\n\n# Duyệt qua các combination và in ra từng tổ hợp\nfor combo in combinations:\n    print(combo)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 189,
    "level": "Nhóm 181-190",
    "title": "189 - Viết chương trình để sử dụng itertools để tạo ra một product",
    "desc": "Đề bài yêu cầu viết một chương trình để sử dụng thư viện `itertools` của Python để tạo ra các product (phép nhân Cartesian). Product là tất cả các kết hợp có thể có của các phần tử trong các collection khác nhau.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import itertools\n\n# Định nghĩa các collection\nlist1 = [1, 2]\nlist2 = ['a', 'b']\nlist3 = ['x', 'y']\n\n# Tạo ra các product từ các collection\nproduct_result = itertools.product(list1, list2, list3)\n\n# Duyệt qua các product và in ra từng kết hợp\nfor combo in product_result:\n    print(combo)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 190,
    "level": "Nhóm 181-190",
    "title": "190 - Viết chương trình để sử dụng itertools để tạo ra một combinations_with_replacement",
    "desc": "Đề bài yêu cầu viết một chương trình để sử dụng thư viện `itertools` của Python để tạo ra các combinations with replacement (tổ hợp lặp). Combinations with replacement là các tổ hợp mà cho phép lặp lại các phần tử.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import itertools\n\n# Định nghĩa một danh sách\nmy_list = [1, 2, 3]\n\n# Định nghĩa độ dài của tổ hợp\nr = 2\n\n# Tạo ra các combinations with replacement từ danh sách\ncombinations_with_replacement = itertools.combinations_with_replacement(my_list, r)\n\n# Duyệt qua các combinations with replacement và in ra từng tổ hợp\nfor combo in combinations_with_replacement:\n    print(combo)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 191,
    "level": "Nhóm 191-200",
    "title": "191 - Viết chương trình để tạo một generator sinh ra các số nguyên từ 1 đến n",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các số nguyên từ 1 đến n.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def count_up_to(n):\n    count = 1\n    while count <= n:\n        yield count\n        count += 1\n\nfor number in count_up_to(5):\n    print(number)  # Output: 1, 2, 3, 4, 5",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 192,
    "level": "Nhóm 191-200",
    "title": "192 - Viết chương trình để tạo một generator sinh ra các số Fibonacci",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các số Fibonacci. Số Fibonacci là một dãy số bắt đầu từ 0 và 1, mỗi số tiếp theo trong dãy là tổng của hai số trước đó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\n# Sử dụng generator\nn = 10  # Ví dụ với n = 10\nfor number in fibonacci(n):\n    print(number)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 193,
    "level": "Nhóm 191-200",
    "title": "193 - Viết chương trình để tạo một generator sinh ra các số nguyên tố",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các số nguyên tố. Số nguyên tố là số tự nhiên lớn hơn 1 và chỉ chia hết cho 1 và chính nó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_prime(num):\n    if num < 2:\n        return False\n    for i in range(2, int(num**0.5) + 1):\n        if num % i == 0:\n            return False\n    return True\n\ndef prime_numbers(n):\n    count = 0\n    num = 2\n    while count < n:\n        if is_prime(num):\n            yield num\n            count += 1\n        num += 1\n\n# Sử dụng generator\nn = 10  # Ví dụ với n = 10\nfor number in prime_numbers(n):\n    print(number)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 194,
    "level": "Nhóm 191-200",
    "title": "194 - Viết chương trình để tạo một generator sinh ra các số chẵn",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các số chẵn. Số chẵn là số nguyên chia hết cho 2.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def even_numbers(n):\n    count = 0\n    num = 2\n    while count < n:\n        yield num\n        count += 1\n        num += 2\n\n# Sử dụng generator\nn = 10  # Ví dụ với n = 10\nfor number in even_numbers(n):\n    print(number)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 195,
    "level": "Nhóm 191-200",
    "title": "195 - Viết chương trình để tạo một generator sinh ra các số lẻ",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các số lẻ. Số lẻ là số nguyên không chia hết cho 2. Sau đó, duyệt qua các phần tử sinh ra bằng hàm `next`.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def count_up_to(n):\n    count = 1\n    while count <= n:\n        yield count\n        count += 1\n\n# Create a generator\nnumbers = count_up_to(5)\n\n# Use next() to get values from the generator\nprint(next(numbers))  # Output: 1\nprint(next(numbers))  # Output: 2\n# ... and so on until 5",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 196,
    "level": "Nhóm 191-200",
    "title": "196 - Viết chương trình để tạo một generator sinh ra các chuỗi từ một danh sách các từ",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các chuỗi từ một danh sách các từ. Mục tiêu là tạo một generator có thể duyệt qua từng từ trong danh sách và trả về từng từ một.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def word_generator(word_list):\n    for word in word_list:\n        yield word\n\n# Sử dụng generator\nword_list = [\"apple\", \"banana\", \"cherry\", \"date\", \"elderberry\"]\nword_gen = word_generator(word_list)\n\n# Duyệt qua các phần tử bằng next\nfor _ in range(len(word_list)):\n    print(next(word_gen))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 197,
    "level": "Nhóm 191-200",
    "title": "197 - Viết chương trình để tạo một generator sinh ra các chuỗi hoàn hảo",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các chuỗi hoàn hảo. Tuy nhiên, vì khái niệm \"chuỗi hoàn hảo\" không được định nghĩa cụ thể trong bài, chúng ta sẽ sử dụng một định nghĩa thông dụng: chuỗi hoàn hảo là một chuỗi đối xứng, tức là chuỗi đọc từ trái sang phải cũng giống như đọc từ phải sang trái.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_palindrome(s):\n    return s == s[::-1]\n\ndef perfect_strings(strings):\n    for s in strings:\n        if is_palindrome(s):\n            yield s\n\n# Sử dụng generator\nstring_list = [\"level\", \"world\", \"radar\", \"python\", \"madam\", \"example\"]\nperfect_gen = perfect_strings(string_list)\n\n# Duyệt qua các phần tử bằng next\ntry:\n    while True:\n        print(next(perfect_gen))\nexcept StopIteration:\n    pass",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 198,
    "level": "Nhóm 191-200",
    "title": "198 - Viết chương trình để tạo một generator sinh ra các số Armstrong",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các số Armstrong. Số Armstrong (hay còn gọi là số Narcissistic) là số nguyên mà tổng của các chữ số được nâng lên lũy thừa bậc `n` (trong đó `n` là số chữ số) bằng chính số đó.\n\nVí dụ:\n\n- Số `153` là một số Armstrong vì `1^3 + 5^3 + 3^3 = 153`.\n- Số `9474` là một số Armstrong vì `9^4 + 4^4 + 7^4 + 4^4 = 9474`.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_armstrong(num):\n    num_str = str(num)\n    power = len(num_str)\n    total = sum(int(digit) ** power for digit in num_str)\n    return total == num\n\ndef armstrong_numbers(n):\n    count = 0\n    num = 1\n    while count < n:\n        if is_armstrong(num):\n            yield num\n            count += 1\n        num += 1\n\n# Sử dụng generator\nn = 10  # Ví dụ với n = 10\narmstrong_gen = armstrong_numbers(n)\n\n# Duyệt qua các phần tử bằng next\nfor _ in range(n):\n    print(next(armstrong_gen))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 199,
    "level": "Nhóm 191-200",
    "title": "199 - Viết chương trình để tạo một generator sinh ra các số hoàn hảo",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một generator sinh ra các số hoàn hảo. Số hoàn hảo là số nguyên dương mà tổng của tất cả các ước số dương đúng của nó (ngoại trừ chính nó) bằng chính số đó.\n\nVí dụ:\n\n- Số `6` là một số hoàn hảo vì các ước số của nó là `1, 2, 3` và `1 + 2 + 3 = 6`.\n- Số `28` là một số hoàn hảo vì các ước số của nó là `1, 2, 4, 7, 14` và `1 + 2 + 4 + 7 + 14 = 28`.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_perfect(num):\n    if num < 2:\n        return False\n    divisors_sum = sum(i for i in range(1, num) if num % i == 0)\n    return divisors_sum == num\n\ndef perfect_numbers(n):\n    count = 0\n    num = 2\n    while count < n:\n        if is_perfect(num):\n            yield num\n            count += 1\n        num += 1\n\n# Sử dụng generator\nn = 3  # Ví dụ với n = 3\nperfect_gen = perfect_numbers(n)\n\n# Duyệt qua các phần tử bằng next\nfor _ in range(n):\n    print(next(perfect_gen))",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 200,
    "level": "Nhóm 191-200",
    "title": "200 - Viết chương trình để tạo một generator sinh ra các số chính phương",
    "desc": "Đề bài yêu cầu chúng ta viết một chương trình Python để tạo một generator sinh ra các số chính phương.",
    "hint": "1. Tạo một hàm generator nhận vào một số nguyên n.\n2. Trong hàm generator, lặp từ 1 đến n và sử dụng từ khóa `yield` để trả về bình phương của mỗi số.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def square_numbers(n):\n    for i in range(1, n+1):\n        yield i * i\n\n# Use the generator\nfor number in square_numbers(5):\n    print(number)  # Output: 1, 4, 9, 16, 25",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 201,
    "level": "Nhóm 201-210",
    "title": "201 - Viết chương trình để vẽ đồ thị đường bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị đường (line plot) sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị đường với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 202,
    "level": "Nhóm 201-210",
    "title": "202 - Viết chương trình để vẽ đồ thị cột bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị cột (bar chart) sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị cột với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 203,
    "level": "Nhóm 201-210",
    "title": "203 - Viết chương trình để vẽ đồ thị tròn bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị tròn (pie chart) sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị tròn với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 204,
    "level": "Nhóm 201-210",
    "title": "204 - Viết chương trình để vẽ đồ thị tán xạ bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị tán xạ (scatter plot) sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị tán xạ với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 205,
    "level": "Nhóm 201-210",
    "title": "205 - Viết chương trình để vẽ đồ thị hộp bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị hộp (box plot) sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị hộp với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 206,
    "level": "Nhóm 201-210",
    "title": "206 - Viết chương trình để vẽ đồ thị thanh ngang bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị thanh ngang (horizontal bar chart) sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị thanh ngang với các dữ liệu đầu vào ngẫu nhiên.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib numpy",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 207,
    "level": "Nhóm 201-210",
    "title": "207 - Viết chương trình để vẽ đồ thị đường cong bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị đường cong (line plot) sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị đường cong với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 208,
    "level": "Nhóm 201-210",
    "title": "208 - Viết chương trình để vẽ đồ thị 3D bằng Matplotlib",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị 3D sử dụng thư viện Matplotlib. Chương trình sẽ hiển thị một đồ thị 3D với ba loại dữ liệu khác nhau.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 209,
    "level": "Nhóm 201-210",
    "title": "209 - Viết chương trình để vẽ đồ thị heatmap bằng Seaborn",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị heatmap (bản đồ nhiệt) sử dụng thư viện Seaborn. Chương trình sẽ hiển thị một heatmap với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install matplotlib\n\n!pip install seaborn",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 210,
    "level": "Nhóm 201-210",
    "title": "210 - Viết chương trình để vẽ đồ thị histogram bằng Seaborn",
    "desc": "Đề bài yêu cầu viết một chương trình Python để vẽ đồ thị histogram (biểu đồ tần suất) sử dụng thư viện Seaborn. Chương trình sẽ hiển thị một histogram với các dữ liệu đầu vào tùy ý.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "!pip install seaborn matplotlib",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 211,
    "level": "Nhóm 211-220",
    "title": "211 - Viết chương trình để kết nối với cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để kết nối và tương tác với cơ sở dữ liệu SQLite. Chương trình sẽ bao gồm các bước từ cài đặt thư viện cần thiết, thiết lập kết nối đến cơ sở dữ liệu, thực hiện các thao tác cơ bản như tạo bảng, chèn dữ liệu và truy vấn dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\n# Kết nối tới cơ sở dữ liệu SQLite\nconn = sqlite3.connect('example.db')\n\n# Tạo đối tượng cursor để tương tác với cơ sở dữ liệu\ncursor = conn.cursor()\n\n# Tạo bảng mới có tên là \"students\"\ncursor.execute('''\n    CREATE TABLE IF NOT EXISTS students (\n        id INTEGER PRIMARY KEY,\n        name TEXT NOT NULL,\n        age INTEGER,\n        grade TEXT\n    )\n''')\n\n# Chèn dữ liệu vào bảng \"students\"\ncursor.execute('''\n    INSERT INTO students (name, age, grade)\n    VALUES ('Alice', 21, 'A')\n''')\ncursor.execute('''\n    INSERT INTO students (name, age, grade)\n    VALUES ('Bob', 22, 'B')\n''')\ncursor.execute('''\n    INSERT INTO students (name, age, grade)\n    VALUES ('Charlie', 23, 'C')\n''')\n\n# Lưu các thay đổi\nconn.commit()\n\n# Truy vấn dữ liệu từ bảng \"students\"\ncursor.execute('SELECT * FROM students')\nrows = cursor.fetchall()\n\n# Hiển thị kết quả truy vấn\nfor row in rows:\n    print(row)\n\n# Đóng kết nối cơ sở dữ liệu\nconn.close()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 212,
    "level": "Nhóm 211-220",
    "title": "212 - Viết chương trình để tạo bảng trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một bảng trong cơ sở dữ liệu SQLite với dữ liệu ban đầu. Nếu bảng đã tồn tại, chương trình sẽ bỏ qua bước tạo bảng và chỉ thực hiện các thao tác chèn dữ liệu và truy vấn dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\n# Kết nối tới cơ sở dữ liệu SQLite\nconn = sqlite3.connect('example.db')\n\n# Tạo đối tượng cursor để tương tác với cơ sở dữ liệu\ncursor = conn.cursor()\n\n# Tạo bảng mới có tên là \"students\" nếu bảng chưa tồn tại\ncursor.execute('''\n    CREATE TABLE IF NOT EXISTS students (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        name TEXT NOT NULL,\n        age INTEGER,\n        grade TEXT\n    )\n''')\n\n# Kiểm tra xem bảng đã tồn tại hay chưa\ncursor.execute('SELECT count(name) FROM sqlite_master WHERE type=\"table\" AND name=\"students\"')\nif cursor.fetchone()[0] == 1:\n    print(\"Bảng 'students' đã tồn tại. Bỏ qua bước tạo bảng.\")\n\n# Chèn dữ liệu vào bảng \"students\"\nstudents_data = [\n    ('Alice', 21, 'A'),\n    ('Bob', 22, 'B'),\n    ('Charlie', 23, 'C')\n]\n\nfor student in students_data:\n    cursor.execute('''\n        INSERT INTO students (name, age, grade)\n        VALUES (?, ?, ?)\n    ''', student)\n\n# Lưu các thay đổi\nconn.commit()\n\n# Truy vấn dữ liệu từ bảng \"students\"\ncursor.execute('SELECT * FROM students')\nrows = cursor.fetchall()\n\n# Hiển thị kết quả truy vấn\nfor row in rows:\n    print(row)\n\n# Đóng kết nối cơ sở dữ liệu\nconn.close()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 213,
    "level": "Nhóm 211-220",
    "title": "213 - Viết chương trình để chèn dữ liệu vào bảng trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để chèn dữ liệu vào bảng trong cơ sở dữ liệu SQLite. Nếu bảng đã tồn tại thì bỏ qua bước tạo bảng. Chương trình sẽ cung cấp một menu để người dùng có thể chọn nhập dữ liệu mới hoặc xem danh sách dữ liệu đã lưu trong cơ sở dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\ndef connect_to_db():\n    return sqlite3.connect('example.db')\n\ndef create_table_if_not_exists(cursor):\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS students (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            age INTEGER,\n            grade TEXT\n        )\n    ''')\n\ndef insert_data(cursor, name, age, grade):\n    cursor.execute('''\n        INSERT INTO students (name, age, grade)\n        VALUES (?, ?, ?)\n    ''', (name, age, grade))\n\ndef display_data(cursor):\n    cursor.execute('SELECT * FROM students')\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef main():\n    conn = connect_to_db()\n    cursor = conn.cursor()\n\n    create_table_if_not_exists(cursor)\n\n    while True:\n        print(\"Menu:\")\n        print(\"1. Nhập dữ liệu mới\")\n        print(\"2. Xem danh sách dữ liệu\")\n        print(\"3. Thoát\")\n        choice = input(\"Chọn một tùy chọn (1/2/3): \")\n\n        if choice == '1':\n            name = input(\"Nhập tên: \")\n            age = input(\"Nhập tuổi: \")\n            grade = input(\"Nhập xếp hạng: \")\n            insert_data(cursor, name, age, grade)\n            conn.commit()\n            print(\"Đã thêm dữ liệu thành công!\")\n        elif choice == '2':\n            display_data(cursor)\n        elif choice == '3':\n            break\n        else:\n            print(\"Lựa chọn không hợp lệ, vui lòng thử lại.\")\n\n    conn.close()\n\nif __name__ == \"__main__\":\n    main()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 214,
    "level": "Nhóm 211-220",
    "title": "214 - Viết chương trình để truy vấn dữ liệu từ bảng trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để truy vấn dữ liệu từ bảng trong cơ sở dữ liệu SQLite. Nếu bảng đã tồn tại thì bỏ qua bước tạo bảng. Chương trình sẽ cung cấp một menu để người dùng có thể chọn xem dữ liệu trong bảng với nhiều tiêu chí khác nhau.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\ndef connect_to_db():\n    return sqlite3.connect('example.db')\n\ndef create_table_if_not_exists(cursor):\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS students (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            age INTEGER,\n            grade TEXT\n        )\n    ''')\n\ndef display_all_data(cursor):\n    cursor.execute('SELECT * FROM students')\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef display_data_by_name(cursor, name):\n    cursor.execute('SELECT * FROM students WHERE name = ?', (name,))\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef display_data_by_age(cursor, age):\n    cursor.execute('SELECT * FROM students WHERE age = ?', (age,))\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef display_data_by_grade(cursor, grade):\n    cursor.execute('SELECT * FROM students WHERE grade = ?', (grade,))\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef main():\n    conn = connect_to_db()\n    cursor = conn.cursor()\n\n    create_table_if_not_exists(cursor)\n\n    while True:\n        print(\"Menu:\")\n        print(\"1. Xem tất cả dữ liệu\")\n        print(\"2. Xem dữ liệu theo tên\")\n        print(\"3. Xem dữ liệu theo tuổi\")\n        print(\"4. Xem dữ liệu theo xếp hạng\")\n        print(\"5. Thoát\")\n        choice = input(\"Chọn một tùy chọn (1/2/3/4/5): \")\n\n        if choice == '1':\n            display_all_data(cursor)\n        elif choice == '2':\n            name = input(\"Nhập tên: \")\n            display_data_by_name(cursor, name)\n        elif choice == '3':\n            age = input(\"Nhập tuổi: \")\n            display_data_by_age(cursor, age)\n        elif choice == '4':\n            grade = input(\"Nhập xếp hạng: \")\n            display_data_by_grade(cursor, grade)\n        elif choice == '5':\n            break\n        else:\n            print(\"Lựa chọn không hợp lệ, vui lòng thử lại.\")\n\n    conn.close()\n\nif __name__ == \"__main__\":\n    main()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 215,
    "level": "Nhóm 211-220",
    "title": "215 - Viết chương trình để cập nhật dữ liệu trong bảng trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để cập nhật dữ liệu trong bảng của cơ sở dữ liệu SQLite. Nếu bảng đã tồn tại thì bỏ qua bước tạo bảng. Chương trình sẽ cung cấp một menu để người dùng có thể xem toàn bộ dữ liệu và cập nhật dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\ndef connect_to_db():\n    return sqlite3.connect('example.db')\n\ndef create_table_if_not_exists(cursor):\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS students (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            age INTEGER,\n            grade TEXT\n        )\n    ''')\n\ndef display_all_data(cursor):\n    cursor.execute('SELECT * FROM students')\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef update_data_by_id(cursor, student_id, name, age, grade):\n    cursor.execute('''\n        UPDATE students\n        SET name = ?, age = ?, grade = ?\n        WHERE id = ?\n    ''', (name, age, grade, student_id))\n\ndef main():\n    conn = connect_to_db()\n    cursor = conn.cursor()\n\n    create_table_if_not_exists(cursor)\n\n    while True:\n        print(\"Menu:\")\n        print(\"1. Xem toàn bộ dữ liệu\")\n        print(\"2. Cập nhật dữ liệu theo ID\")\n        print(\"3. Thoát\")\n        choice = input(\"Chọn một tùy chọn (1/2/3): \")\n\n        if choice == '1':\n            display_all_data(cursor)\n        elif choice == '2':\n            student_id = input(\"Nhập ID của sinh viên cần cập nhật: \")\n            name = input(\"Nhập tên mới: \")\n            age = input(\"Nhập tuổi mới: \")\n            grade = input(\"Nhập xếp hạng mới: \")\n            update_data_by_id(cursor, student_id, name, age, grade)\n            conn.commit()\n            print(\"Dữ liệu đã được cập nhật thành công!\")\n        elif choice == '3':\n            break\n        else:\n            print(\"Lựa chọn không hợp lệ, vui lòng thử lại.\")\n\n    conn.close()\n\nif __name__ == \"__main__\":\n    main()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 216,
    "level": "Nhóm 211-220",
    "title": "216 - Viết chương trình để xóa dữ liệu trong bảng trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để xóa dữ liệu trong bảng của cơ sở dữ liệu SQLite. Chương trình sẽ cung cấp một menu để người dùng có thể xem toàn bộ dữ liệu và xóa dữ liệu theo ID hoặc xóa toàn bộ dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\ndef connect_to_db():\n    return sqlite3.connect('example.db')\n\ndef create_table_if_not_exists(cursor):\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS students (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            age INTEGER,\n            grade TEXT\n        )\n    ''')\n\ndef display_all_data(cursor):\n    cursor.execute('SELECT * FROM students')\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef delete_data_by_id(cursor, student_id):\n    cursor.execute('''\n        DELETE FROM students WHERE id = ?\n    ''', (student_id,))\n\ndef delete_all_data(cursor):\n    cursor.execute('DELETE FROM students')\n\ndef main():\n    conn = connect_to_db()\n    cursor = conn.cursor()\n\n    create_table_if_not_exists(cursor)\n\n    while True:\n        print(\"Menu:\")\n        print(\"1. Xem toàn bộ dữ liệu\")\n        print(\"2. Xóa dữ liệu theo ID\")\n        print(\"3. Xóa toàn bộ dữ liệu\")\n        print(\"4. Thoát\")\n        choice = input(\"Chọn một tùy chọn (1/2/3/4): \")\n\n        if choice == '1':\n            display_all_data(cursor)\n        elif choice == '2':\n            student_id = input(\"Nhập ID của sinh viên cần xóa: \")\n            delete_data_by_id(cursor, student_id)\n            conn.commit()\n            print(f\"Dữ liệu có ID {student_id} đã được xóa thành công!\")\n        elif choice == '3':\n            delete_all_data(cursor)\n            conn.commit()\n            print(\"Toàn bộ dữ liệu đã được xóa thành công!\")\n        elif choice == '4':\n            break\n        else:\n            print(\"Lựa chọn không hợp lệ, vui lòng thử lại.\")\n\n    conn.close()\n\nif __name__ == \"__main__\":\n    main()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 217,
    "level": "Nhóm 211-220",
    "title": "217 - Viết chương trình để tạo bảng quan hệ trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo các bảng quan hệ trong cơ sở dữ liệu SQLite. Cụ thể, cần tạo ba bảng: Học Sinh, Lớp Học, và Môn Học.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\ndef connect_to_db():\n    return sqlite3.connect('example.db')\n\ndef create_tables(cursor):\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS Students (\n            student_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            age INTEGER,\n            class_id INTEGER,\n            FOREIGN KEY (class_id) REFERENCES Classes(class_id)\n        )\n    ''')\n\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS Classes (\n            class_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            class_name TEXT NOT NULL\n        )\n    ''')\n\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS Subjects (\n            subject_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            subject_name TEXT NOT NULL,\n            student_id INTEGER,\n            FOREIGN KEY (student_id) REFERENCES Students(student_id)\n        )\n    ''')\n\ndef main():\n    conn = connect_to_db()\n    cursor = conn.cursor()\n\n    create_tables(cursor)\n\n    conn.commit()\n    conn.close()\n    print(\"Các bảng đã được tạo thành công trong cơ sở dữ liệu!\")\n\nif __name__ == \"__main__\":\n    main()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 218,
    "level": "Nhóm 211-220",
    "title": "218 - Viết chương trình để thực hiện join giữa hai bảng trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để thực hiện phép join giữa hai bảng trong cơ sở dữ liệu SQLite. Chương trình sẽ cung cấp một menu để người dùng có thể xem dữ liệu từng bảng và dữ liệu join.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\ndef connect_to_db():\n    return sqlite3.connect('example.db')\n\ndef create_tables(cursor):\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS Students (\n            student_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            age INTEGER,\n            class_id INTEGER,\n            FOREIGN KEY (class_id) REFERENCES Classes(class_id)\n        )\n    ''')\n\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS Classes (\n            class_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            class_name TEXT NOT NULL\n        )\n    ''')\n\ndef insert_sample_data(cursor):\n    # Thêm dữ liệu mẫu vào bảng Classes\n    cursor.execute('INSERT INTO Classes (class_name) VALUES (\"Class A\")')\n    cursor.execute('INSERT INTO Classes (class_name) VALUES (\"Class B\")')\n\n    # Thêm dữ liệu mẫu vào bảng Students\n    cursor.execute('INSERT INTO Students (name, age, class_id) VALUES (\"Alice\", 20, 1)')\n    cursor.execute('INSERT INTO Students (name, age, class_id) VALUES (\"Bob\", 22, 2)')\n    cursor.execute('INSERT INTO Students (name, age, class_id) VALUES (\"Charlie\", 23, 1)')\n\ndef display_all_data_from_students(cursor):\n    cursor.execute('SELECT * FROM Students')\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef display_all_data_from_classes(cursor):\n    cursor.execute('SELECT * FROM Classes')\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef display_joined_data(cursor):\n    cursor.execute('''\n        SELECT Students.student_id, Students.name, Students.age, Classes.class_name\n        FROM Students\n        JOIN Classes ON Students.class_id = Classes.class_id\n    ''')\n    rows = cursor.fetchall()\n    for row in rows:\n        print(row)\n\ndef main():\n    conn = connect_to_db()\n    cursor = conn.cursor()\n\n    create_tables(cursor)\n    insert_sample_data(cursor)\n    conn.commit()\n\n    while True:\n        print(\"Menu:\")\n        print(\"1. Xem dữ liệu từ bảng Học Sinh\")\n        print(\"2. Xem dữ liệu từ bảng Lớp Học\")\n        print(\"3. Xem dữ liệu từ phép join giữa hai bảng\")\n        print(\"4. Thoát\")\n        choice = input(\"Chọn một tùy chọn (1/2/3/4): \")\n\n        if choice == '1':\n            display_all_data_from_students(cursor)\n        elif choice == '2':\n            display_all_data_from_classes(cursor)\n        elif choice == '3':\n            display_joined_data(cursor)\n        elif choice == '4':\n            break\n        else:\n            print(\"Lựa chọn không hợp lệ, vui lòng thử lại.\")\n\n    conn.close()\n\nif __name__ == \"__main__\":\n    main()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 219,
    "level": "Nhóm 211-220",
    "title": "219 - Viết chương trình để thực hiện aggregate functions trong cơ sở dữ liệu SQL",
    "desc": "Đề bài yêu cầu viết một chương trình Python để thực hiện các aggregate functions (các hàm tổng hợp) trong cơ sở dữ liệu SQLite. Chương trình sẽ cung cấp một menu để người dùng có thể chọn và xem kết quả của các hàm tổng hợp này.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3\n\ndef connect_to_db():\n    return sqlite3.connect('example.db')\n\ndef create_table(cursor):\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS Students (\n            student_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            age INTEGER NOT NULL\n        )\n    ''')\n\ndef insert_sample_data(cursor):\n    cursor.execute('INSERT INTO Students (name, age) VALUES (\"Alice\", 20)')\n    cursor.execute('INSERT INTO Students (name, age) VALUES (\"Bob\", 22)')\n    cursor.execute('INSERT INTO Students (name, age) VALUES (\"Charlie\", 23)')\n    cursor.execute('INSERT INTO Students (name, age) VALUES (\"David\", 21)')\n    cursor.execute('INSERT INTO Students (name, age) VALUES (\"Eve\", 22)')\n\ndef get_total_students(cursor):\n    cursor.execute('SELECT COUNT(*) FROM Students')\n    return cursor.fetchone()[0]\n\ndef get_average_age(cursor):\n    cursor.execute('SELECT AVG(age) FROM Students')\n    return cursor.fetchone()[0]\n\ndef get_max_age(cursor):\n    cursor.execute('SELECT MAX(age) FROM Students')\n    return cursor.fetchone()[0]\n\ndef get_min_age(cursor):\n    cursor.execute('SELECT MIN(age) FROM Students')\n    return cursor.fetchone()[0]\n\ndef main():\n    conn = connect_to_db()\n    cursor = conn.cursor()\n\n    create_table(cursor)\n    insert_sample_data(cursor)\n    conn.commit()\n\n    while True:\n        print(\"Menu:\")\n        print(\"1. Xem tổng số học sinh\")\n        print(\"2. Xem tuổi trung bình của học sinh\")\n        print(\"3. Xem tuổi lớn nhất của học sinh\")\n        print(\"4. Xem tuổi nhỏ nhất của học sinh\")\n        print(\"5. Thoát\")\n        choice = input(\"Chọn một tùy chọn (1/2/3/4/5): \")\n\n        if choice == '1':\n            total_students = get_total_students(cursor)\n            print(f\"Tổng số học sinh: {total_students}\")\n        elif choice == '2':\n            average_age = get_average_age(cursor)\n            print(f\"Tuổi trung bình của học sinh: {average_age:.2f}\")\n        elif choice == '3':\n            max_age = get_max_age(cursor)\n            print(f\"Tuổi lớn nhất của học sinh: {max_age}\")\n        elif choice == '4':\n            min_age = get_min_age(cursor)\n            print(f\"Tuổi nhỏ nhất của học sinh: {min_age}\")\n        elif choice == '5':\n            break\n        else:\n            print(\"Lựa chọn không hợp lệ, vui lòng thử lại.\")\n\n    conn.close()\n\nif __name__ == \"__main__\":\n    main()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 220,
    "level": "Nhóm 211-220",
    "title": "220 - Viết chương trình để thực hiện subquery trong cơ sở dữ liệu SQL",
    "desc": "Bài tập yêu cầu viết một chương trình Python để thực hiện các truy vấn phụ (subquery) trên cơ sở dữ liệu SQLite. Chương trình sẽ có một menu để người dùng chọn và hiển thị kết quả của các truy vấn chính và truy vấn phụ.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import sqlite3",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 221,
    "level": "Nhóm 221-230",
    "title": "221 - Viết chương trình để đọc dữ liệu từ tệp CSV",
    "desc": "Đề bài yêu cầu viết một chương trình Python để đọc dữ liệu từ tệp CSV. Chương trình cần thực hiện việc mở và đọc nội dung của tệp CSV, sau đó xử lý và hiển thị dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import csv\n\n# Đường dẫn đến tệp CSV\nfile_path = 'path_to_your_csv_file.csv'\n\n# Đọc và hiển thị nội dung tệp CSV\nwith open(file_path, newline='', encoding='utf-8') as csvfile:\n    csvreader = csv.reader(csvfile)\n    for row in csvreader:\n        print(row)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 222,
    "level": "Nhóm 221-230",
    "title": "222 - Viết chương trình để ghi dữ liệu vào tệp CSV",
    "desc": "Đề bài yêu cầu viết một chương trình Python để ghi dữ liệu vào tệp CSV. Chương trình sẽ tạo và ghi dữ liệu vào một tệp CSV mới.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import csv\n\n# Dữ liệu cần ghi vào tệp CSV\ndata = [\n    ['Name', 'Age', 'City'],\n    ['Alice', 30, 'New York'],\n    ['Bob', 25, 'Los Angeles'],\n    ['Charlie', 35, 'Chicago']\n]\n\n# Đường dẫn đến tệp CSV\nfile_path = 'output.csv'\n\n# Ghi dữ liệu vào tệp CSV\nwith open(file_path, mode='w', newline='', encoding='utf-8') as csvfile:\n    csvwriter = csv.writer(csvfile)\n    for row in data:\n        csvwriter.writerow(row)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 223,
    "level": "Nhóm 221-230",
    "title": "223 - Viết chương trình để đọc dữ liệu từ tệp Excel",
    "desc": "Đề bài yêu cầu viết một chương trình Python để đọc dữ liệu từ tệp Excel. Chương trình sẽ mở và đọc nội dung của tệp Excel, sau đó hiển thị dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import openpyxl\n\n# Đường dẫn đến tệp Excel\nfile_path = 'path_to_your_excel_file.xlsx'\n\n# Mở tệp Excel\nworkbook = openpyxl.load_workbook(file_path)\n\n# Chọn sheet cần đọc (ví dụ: sheet đầu tiên)\nsheet = workbook.active\n\n# Đọc và hiển thị nội dung của sheet\nfor row in sheet.iter_rows(values_only=True):\n    print(row)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 224,
    "level": "Nhóm 221-230",
    "title": "224 - Viết chương trình để ghi dữ liệu vào tệp Excel",
    "desc": "Đề bài yêu cầu viết một chương trình Python để ghi dữ liệu vào tệp Excel. Chương trình sẽ tạo và ghi dữ liệu vào một tệp Excel mới.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import openpyxl\n\n# Dữ liệu cần ghi vào tệp Excel\ndata = [\n    ['Name', 'Age', 'City'],\n    ['Alice', 30, 'New York'],\n    ['Bob', 25, 'Los Angeles'],\n    ['Charlie', 35, 'Chicago']\n]\n\n# Tạo workbook mới\nworkbook = openpyxl.Workbook()\nsheet = workbook.active\n\n# Ghi dữ liệu vào sheet\nfor row in data:\n    sheet.append(row)\n\n# Đường dẫn đến tệp Excel\nfile_path = 'output.xlsx'\n\n# Lưu workbook vào tệp Excel\nworkbook.save(file_path)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 225,
    "level": "Nhóm 221-230",
    "title": "225 - Viết chương trình để đọc dữ liệu từ tệp JSON",
    "desc": "Đề bài yêu cầu viết một chương trình Python để đọc dữ liệu từ tệp JSON. Chương trình sẽ mở và đọc nội dung của tệp JSON, sau đó hiển thị dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import json\n\n# Đường dẫn đến tệp JSON\nfile_path = 'students.json'\n\n# Đọc dữ liệu từ tệp JSON\nwith open(file_path, 'r', encoding='utf-8') as jsonfile:\n    data = json.load(jsonfile)\n\n# Hiển thị dữ liệu\nprint(data)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 226,
    "level": "Nhóm 221-230",
    "title": "226 - Viết chương trình để ghi dữ liệu vào tệp JSON",
    "desc": "Đề bài yêu cầu viết một chương trình Python để ghi dữ liệu vào tệp JSON. Dữ liệu sẽ là một danh sách học sinh, mỗi học sinh có các thông tin như tên, tuổi và thành phố. Chương trình sẽ tạo và ghi dữ liệu vào một tệp JSON mới.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import json\n\n# Dữ liệu giả về danh sách học sinh\nstudents = [\n    {\"name\": \"Alice\", \"age\": 30, \"city\": \"New York\"},\n    {\"name\": \"Bob\", \"age\": 25, \"city\": \"Los Angeles\"},\n    {\"name\": \"Charlie\", \"age\": 35, \"city\": \"Chicago\"}\n]\n\n# Đường dẫn đến tệp JSON\nfile_path = 'students.json'\n\n# Ghi dữ liệu vào tệp JSON\nwith open(file_path, 'w', encoding='utf-8') as jsonfile:\n    json.dump(students, jsonfile, ensure_ascii=False, indent=4)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 227,
    "level": "Nhóm 221-230",
    "title": "227 - Viết chương trình để phân tích dữ liệu từ tệp CSV",
    "desc": "Đề bài yêu cầu viết một chương trình Python để phân tích dữ liệu từ tệp CSV và chuyển đổi dữ liệu đó thành một mảng các đối tượng của một lớp tương ứng. Chương trình cần thực hiện việc mở và đọc nội dung của tệp CSV, sau đó tạo các đối tượng từ dữ liệu đọc được và lưu trữ chúng trong một danh sách.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class Student:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\n    def __repr__(self):\n        return f\"Student(name={self.name}, age={self.age}, city={self.city})\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 228,
    "level": "Nhóm 221-230",
    "title": "228 - Viết chương trình để phân tích dữ liệu từ tệp Excel",
    "desc": "Đề bài yêu cầu viết một chương trình Python để phân tích dữ liệu từ tệp Excel và chuyển đổi dữ liệu đó thành một mảng các đối tượng của một lớp tương ứng. Chương trình cần thực hiện việc mở và đọc nội dung của tệp Excel, sau đó tạo các đối tượng từ dữ liệu đọc được và lưu trữ chúng trong một danh sách.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class Student:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\n    def __repr__(self):\n        return f\"Student(name={self.name}, age={self.age}, city={self.city})\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 229,
    "level": "Nhóm 221-230",
    "title": "229 - Viết chương trình để phân tích dữ liệu từ tệp JSON",
    "desc": "Đề bài yêu cầu viết một chương trình Python để phân tích dữ liệu từ tệp JSON và chuyển đổi dữ liệu đó thành một mảng các đối tượng của một lớp tương ứng. Chương trình cần thực hiện việc mở và đọc nội dung của tệp JSON, sau đó tạo các đối tượng từ dữ liệu đọc được và lưu trữ chúng trong một danh sách.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "class Student:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\n    def __repr__(self):\n        return f\"Student(name={self.name}, age={self.age}, city={self.city})\"",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 230,
    "level": "Nhóm 221-230",
    "title": "230 - Viết chương trình để tạo báo cáo dữ liệu đơn giản",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo báo cáo dữ liệu đơn giản. Chương trình sẽ đọc dữ liệu từ một nguồn (tệp CSV, JSON, hoặc Excel), phân tích dữ liệu, và tạo một báo cáo đơn giản dưới dạng văn bản.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import pandas as pd\nimport json\nimport openpyxl\n\ndef read_csv(file_path):\n    return pd.read_csv(file_path)\n\ndef read_json(file_path):\n    with open(file_path, 'r', encoding='utf-8') as jsonfile:\n        data = json.load(jsonfile)\n    return pd.DataFrame(data)\n\ndef read_excel(file_path):\n    return pd.read_excel(file_path)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 231,
    "level": "Nhóm 231-240",
    "title": "231 - Viết chương trình để tải xuống một tệp từ internet",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tải xuống một tệp từ internet. Chương trình này cần phải lấy URL của tệp từ người dùng, sau đó tải tệp đó về và lưu vào hệ thống tệp cục bộ.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\n\ndef download_file(url, local_filename):\n    # Gửi yêu cầu HTTP GET đến URL\n    with requests.get(url, stream=True) as r:\n        # Kiểm tra mã trạng thái của phản hồi\n        r.raise_for_status()\n        # Mở tệp cục bộ để ghi\n        with open(local_filename, 'wb') as f:\n            # Ghi dữ liệu vào tệp theo từng khối (chunk)\n            for chunk in r.iter_content(chunk_size=8192):\n                f.write(chunk)\n    return local_filename\n\n# Nhận URL từ người dùng\nurl = input(\"Nhập URL của tệp cần tải xuống: \")\nlocal_filename = url.split('/')[-1]  # Tạo tên tệp cục bộ từ URL\n\n# Gọi hàm để tải tệp xuống\ntry:\n    download_file(url, local_filename)\n    print(f\"Tệp đã được tải xuống thành công và lưu tại: {local_filename}\")\nexcept Exception as e:\n    print(f\"Có lỗi xảy ra: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 232,
    "level": "Nhóm 231-240",
    "title": "232 - Viết chương trình để kiểm tra kết nối internet",
    "desc": "Đề bài yêu cầu viết một chương trình Python để kiểm tra xem máy tính có kết nối internet hay không. Chương trình này cần gửi yêu cầu đến một máy chủ đáng tin cậy (ví dụ: Google) và xác định xem có thể nhận được phản hồi hay không.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\n\ndef check_internet_connection():\n    url = \"http://www.google.com\"\n    timeout = 5\n    try:\n        # Gửi yêu cầu GET đến URL và thiết lập thời gian chờ\n        response = requests.get(url, timeout=timeout)\n        # Kiểm tra mã trạng thái của phản hồi\n        if response.status_code == 200:\n            print(\"Kết nối internet hoạt động bình thường.\")\n        else:\n            print(\"Không thể kết nối internet.\")\n    except requests.ConnectionError:\n        print(\"Không thể kết nối internet.\")\n    except requests.Timeout:\n        print(\"Yêu cầu kết nối internet đã bị quá thời gian chờ.\")\n\n# Gọi hàm kiểm tra kết nối internet\ncheck_internet_connection()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 233,
    "level": "Nhóm 231-240",
    "title": "233 - Viết chương trình để kiểm tra tốc độ internet",
    "desc": "Đề bài yêu cầu viết một chương trình Python để kiểm tra tốc độ internet. Chương trình này cần đo lường tốc độ tải xuống, tốc độ tải lên và độ trễ (ping).",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import speedtest\n\ndef check_internet_speed():\n    # Khởi tạo đối tượng Speedtest\n    st = speedtest.Speedtest()\n\n    # Chọn máy chủ tốt nhất dựa trên ping\n    st.get_best_server()\n\n    # Đo tốc độ tải xuống\n    download_speed = st.download()\n\n    # Đo tốc độ tải lên\n    upload_speed = st.upload()\n\n    # Đo độ trễ (ping)\n    ping = st.results.ping\n\n    # Chuyển đổi tốc độ từ bps sang Mbps\n    download_speed_mbps = download_speed / 1_000_000\n    upload_speed_mbps = upload_speed / 1_000_000\n\n    # In kết quả\n    print(f\"Tốc độ tải xuống: {download_speed_mbps:.2f} Mbps\")\n    print(f\"Tốc độ tải lên: {upload_speed_mbps:.2f} Mbps\")\n    print(f\"Độ trễ (ping): {ping:.2f} ms\")\n\n# Gọi hàm kiểm tra tốc độ internet\ncheck_internet_speed()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 234,
    "level": "Nhóm 231-240",
    "title": "234 - Viết chương trình để gửi email",
    "desc": "Đề bài yêu cầu viết một chương trình Python để gửi email. Chương trình này cần sử dụng giao thức SMTP để gửi email từ một tài khoản email đến một tài khoản khác. Người dùng cần cung cấp thông tin đăng nhập email, địa chỉ người nhận, tiêu đề và nội dung email.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import smtplib\nfrom email.mime.multipart import MIMEMultipart\nfrom email.mime.text import MIMEText\n\ndef send_email(sender_email, sender_password, recipient_email, subject, body):\n    # Tạo đối tượng MIMEMultipart\n    msg = MIMEMultipart()\n    msg['From'] = sender_email\n    msg['To'] = recipient_email\n    msg['Subject'] = subject\n\n    # Gắn phần nội dung email vào đối tượng MIMEText\n    msg.attach(MIMEText(body, 'plain'))\n\n    try:\n        # Kết nối đến máy chủ SMTP của Gmail\n        server = smtplib.SMTP('smtp.gmail.com', 587)\n        server.starttls()\n\n        # Đăng nhập vào tài khoản email của người gửi\n        server.login(sender_email, sender_password)\n\n        # Gửi email\n        text = msg.as_string()\n        server.sendmail(sender_email, recipient_email, text)\n\n        # Đóng kết nối đến máy chủ SMTP\n        server.quit()\n\n        print(\"Email đã được gửi thành công.\")\n    except Exception as e:\n        print(f\"Có lỗi xảy ra khi gửi email: {e}\")\n\n# Lấy thông tin từ người dùng\nsender_email = input(\"Nhập địa chỉ email người gửi: \")\nsender_password = input(\"Nhập mật khẩu của tài khoản email người gửi: \")\nrecipient_email = input(\"Nhập địa chỉ email người nhận: \")\nsubject = input(\"Nhập tiêu đề email: \")\nbody = input(\"Nhập nội dung email: \")\n\n# Gọi hàm để gửi email\nsend_email(sender_email, sender_password, recipient_email, subject, body)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 235,
    "level": "Nhóm 231-240",
    "title": "235 - Viết chương trình để nhận email",
    "desc": "Đề bài yêu cầu viết một chương trình Python để nhận email từ một hộp thư đến. Chương trình này cần sử dụng giao thức IMAP để kết nối đến máy chủ email và truy xuất email từ hộp thư đến của người dùng.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import imaplib\nimport email\nfrom email.header import decode_header\n\ndef receive_email(email_user, email_pass):\n    # Kết nối đến máy chủ IMAP của Gmail\n    mail = imaplib.IMAP4_SSL(\"imap.gmail.com\")\n\n    # Đăng nhập vào tài khoản email của người dùng\n    try:\n        mail.login(email_user, email_pass)\n    except imaplib.IMAP4.error as e:\n        print(f\"Lỗi đăng nhập: {e}\")\n        return\n\n    # Chọn hộp thư đến (INBOX)\n    mail.select(\"inbox\")\n\n    # Tìm kiếm tất cả các email trong hộp thư đến\n    status, messages = mail.search(None, \"ALL\")\n\n    # Chuyển đổi danh sách email ID thành một danh sách các số nguyên\n    email_ids = messages[0].split()\n\n    # Giới hạn số lượng email cần lấy (ví dụ: 10 email gần nhất)\n    num_emails = 10\n    latest_email_ids = email_ids[-num_emails:]\n\n    for e_id in latest_email_ids:\n        # Lấy dữ liệu email\n        status, data = mail.fetch(e_id, \"(RFC822)\")\n\n        for response_part in data:\n            if isinstance(response_part, tuple):\n                msg = email.message_from_bytes(response_part[1])\n\n                # Lấy thông tin từ email\n                subject, encoding = decode_header(msg[\"Subject\"])[0]\n                if isinstance(subject, bytes):\n                    subject = subject.decode(encoding if encoding else \"utf-8\")\n\n                from_ = msg.get(\"From\")\n                date_ = msg.get(\"Date\")\n\n                print(f\"Subject: {subject}\")\n                print(f\"From: {from_}\")\n                print(f\"Date: {date_}\")\n                print(\"=\"*50)\n\n                # Nếu email có nhiều phần (multi-part), duyệt qua từng phần\n                if msg.is_multipart():\n                    for part in msg.walk():\n                        content_type = part.get_content_type()\n                        content_disposition = str(part.get(\"Content-Disposition\"))\n\n                        try:\n                            # Lấy nội dung của phần hiện tại\n                            body = part.get_payload(decode=True).decode()\n                        except:\n                            pass\n\n                        # In nội dung của email\n                        if content_type == \"text/plain\" and \"attachment\" not in content_disposition:\n                            print(\"Body:\", body)\n                        elif \"attachment\" in content_disposition:\n                            print(\"Email có tệp đính kèm.\")\n                else:\n                    content_type = msg.get_content_type()\n                    body = msg.get_payload(decode=True).decode()\n                    if content_type == \"text/plain\":\n                        print(\"Body:\", body)\n\n    # Đóng kết nối với máy chủ\n    mail.logout()\n\n# Lấy thông tin từ người dùng\nemail_user = input(\"Nhập địa chỉ email của bạn: \")\nemail_pass = input(\"Nhập mật khẩu của tài khoản email: \")\n\n# Gọi hàm để nhận email\nreceive_email(email_user, email_pass)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 236,
    "level": "Nhóm 231-240",
    "title": "236 - Viết chương trình để phân giải tên miền",
    "desc": "Đề bài yêu cầu viết một chương trình Python để phân giải tên miền (DNS resolution). Chương trình này sẽ nhận vào một tên miền và trả về địa chỉ IP tương ứng của tên miền đó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import socket\n\ndef resolve_domain(domain):\n    try:\n        # Phân giải tên miền thành địa chỉ IP\n        ip_address = socket.gethostbyname(domain)\n        return ip_address\n    except socket.gaierror as e:\n        return f\"Không thể phân giải tên miền: {e}\"\n\n# Lấy tên miền từ người dùng\ndomain = input(\"Nhập tên miền cần phân giải: \")\n\n# Gọi hàm để phân giải tên miền\nip_address = resolve_domain(domain)\nprint(f\"Địa chỉ IP của tên miền {domain} là: {ip_address}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 237,
    "level": "Nhóm 231-240",
    "title": "237 - Viết chương trình để tạo một máy chủ TCP đơn giản",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một máy chủ TCP đơn giản. Máy chủ này sẽ lắng nghe các kết nối từ các máy khách, nhận và phản hồi các thông điệp từ máy khách.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import socket\n\ndef start_tcp_server(host='127.0.0.1', port=65432):\n    # Tạo một socket TCP\n    server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n\n    # Gán socket đến một địa chỉ IP và một cổng\n    server_socket.bind((host, port))\n\n    # Đặt socket ở trạng thái lắng nghe các kết nối đến\n    server_socket.listen()\n    print(f\"Máy chủ TCP đang lắng nghe tại {host}:{port}...\")\n\n    while True:\n        # Chấp nhận kết nối từ máy khách\n        client_socket, client_address = server_socket.accept()\n        print(f\"Đã kết nối với {client_address}\")\n\n        with client_socket:\n            while True:\n                # Nhận dữ liệu từ máy khách\n                data = client_socket.recv(1024)\n                if not data:\n                    break\n                print(f\"Nhận được từ {client_address}: {data.decode()}\")\n\n                # Phản hồi lại cho máy khách\n                client_socket.sendall(data)\n\n# Bắt đầu máy chủ TCP\nstart_tcp_server()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 238,
    "level": "Nhóm 231-240",
    "title": "238 - Viết chương trình để tạo một máy khách TCP đơn giản",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một máy khách TCP đơn giản. Máy khách này sẽ kết nối tới một máy chủ TCP, gửi thông điệp đến máy chủ và nhận phản hồi từ máy chủ.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import socket\n\ndef start_tcp_client(host='127.0.0.1', port=65432, message=\"Hello, Server!\"):\n    # Tạo một socket TCP\n    client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n\n    # Kết nối đến máy chủ với địa chỉ IP và cổng cụ thể\n    client_socket.connect((host, port))\n    print(f\"Kết nối đến máy chủ {host}:{port}\")\n\n    try:\n        # Gửi thông điệp đến máy chủ\n        client_socket.sendall(message.encode())\n        print(f\"Đã gửi: {message}\")\n\n        # Nhận phản hồi từ máy chủ\n        data = client_socket.recv(1024)\n        print(f\"Phản hồi từ máy chủ: {data.decode()}\")\n    except Exception as e:\n        print(f\"Có lỗi xảy ra: {e}\")\n    finally:\n        # Đóng kết nối\n        client_socket.close()\n        print(\"Đã đóng kết nối\")\n\n# Lấy địa chỉ IP, cổng và thông điệp từ người dùng\nhost = input(\"Nhập địa chỉ IP của máy chủ: \")\nport = int(input(\"Nhập cổng của máy chủ: \"))\nmessage = input(\"Nhập thông điệp cần gửi: \")\n\n# Gọi hàm để bắt đầu máy khách TCP\nstart_tcp_client(host, port, message)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 239,
    "level": "Nhóm 231-240",
    "title": "239 - Viết chương trình để tạo một máy chủ UDP đơn giản",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một máy chủ UDP đơn giản. Máy chủ này sẽ lắng nghe các gói tin từ các máy khách và phản hồi lại.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import socket\n\ndef start_udp_server(host='127.0.0.1', port=65432):\n    # Tạo một socket UDP\n    server_socket = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\n\n    # Gán socket đến một địa chỉ IP và một cổng\n    server_socket.bind((host, port))\n    print(f\"Máy chủ UDP đang lắng nghe tại {host}:{port}...\")\n\n    while True:\n        # Nhận dữ liệu từ máy khách\n        data, client_address = server_socket.recvfrom(1024)\n        print(f\"Nhận được từ {client_address}: {data.decode()}\")\n\n        # Phản hồi lại cho máy khách\n        response = f\"Đã nhận được: {data.decode()}\"\n        server_socket.sendto(response.encode(), client_address)\n\n# Bắt đầu máy chủ UDP\nstart_udp_server()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 240,
    "level": "Nhóm 231-240",
    "title": "240 - Viết chương trình để tạo một máy khách UDP đơn giản",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tạo một máy khách UDP đơn giản. Máy khách này sẽ gửi gói tin đến máy chủ UDP và nhận phản hồi từ máy chủ.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import socket\n\ndef start_udp_client(host='127.0.0.1', port=65432, message=\"Hello, Server!\"):\n    # Tạo một socket UDP\n    client_socket = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\n\n    try:\n        # Gửi thông điệp đến máy chủ\n        client_socket.sendto(message.encode(), (host, port))\n        print(f\"Đã gửi: {message} đến {host}:{port}\")\n\n        # Nhận phản hồi từ máy chủ\n        data, server = client_socket.recvfrom(1024)\n        print(f\"Phản hồi từ máy chủ: {data.decode()}\")\n    except Exception as e:\n        print(f\"Có lỗi xảy ra: {e}\")\n    finally:\n        # Đóng kết nối\n        client_socket.close()\n        print(\"Đã đóng kết nối\")\n\n# Lấy địa chỉ IP, cổng và thông điệp từ người dùng\nhost = input(\"Nhập địa chỉ IP của máy chủ: \")\nport = int(input(\"Nhập cổng của máy chủ: \"))\nmessage = input(\"Nhập thông điệp cần gửi: \")\n\n# Gọi hàm để bắt đầu máy khách UDP\nstart_udp_client(host, port, message)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 241,
    "level": "Nhóm 241-250",
    "title": "241 - Viết chương trình để gửi yêu cầu GET đến API và lấy dữ liệu",
    "desc": "Đề bài yêu cầu viết một chương trình Python để gửi yêu cầu GET đến một API và lấy dữ liệu từ API đó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\n\n# Bước 2: Định nghĩa URL của API\napi_url = \"https://api.example.com/data\"\n\n# Bước 3: Gửi yêu cầu GET đến API\nresponse = requests.get(api_url)\n\n# Bước 4: Nhận và xử lý dữ liệu trả về từ API\nif response.status_code == 200:\n    data = response.json()\nelse:\n    data = None\n    print(f\"Lỗi khi gửi yêu cầu GET: {response.status_code}\")\n\n# Bước 5: Hiển thị dữ liệu\nif data:\n    print(\"Dữ liệu nhận được từ API:\")\n    print(data)\nelse:\n    print(\"Không nhận được dữ liệu từ API.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 242,
    "level": "Nhóm 241-250",
    "title": "242 - Viết chương trình để gửi yêu cầu POST đến API và lấy dữ liệu",
    "desc": "Đề bài yêu cầu viết một chương trình Python để gửi yêu cầu POST đến một API và lấy dữ liệu từ API đó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\n\n# Bước 2: Định nghĩa URL của API và dữ liệu gửi kèm\napi_url = \"https://api.example.com/data\"\npayload = {\n    \"key1\": \"value1\",\n    \"key2\": \"value2\"\n}\nheaders = {\n    \"Content-Type\": \"application/json\"\n}\n\n# Bước 3: Gửi yêu cầu POST đến API\nresponse = requests.post(api_url, json=payload, headers=headers)\n\n# Bước 4: Nhận và xử lý dữ liệu trả về từ API\nif response.status_code == 200:\n    data = response.json()\nelse:\n    data = None\n    print(f\"Lỗi khi gửi yêu cầu POST: {response.status_code}\")\n\n# Bước 5: Hiển thị dữ liệu\nif data:\n    print(\"Dữ liệu nhận được từ API:\")\n    print(data)\nelse:\n    print(\"Không nhận được dữ liệu từ API.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 243,
    "level": "Nhóm 241-250",
    "title": "243 - Viết chương trình để phân tích dữ liệu JSON từ API",
    "desc": "Đề bài yêu cầu viết một chương trình Python để phân tích dữ liệu JSON nhận được từ API. Điều này bao gồm gửi yêu cầu đến API, nhận dữ liệu JSON và sau đó xử lý dữ liệu này theo một cách cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nimport json\n\n# Bước 2: Định nghĩa URL của API và các cấu hình khác\napi_url = \"https://api.example.com/data\"\nheaders = {\n    \"Accept\": \"application/json\"\n}\n\n# Bước 3: Gửi yêu cầu GET đến API\nresponse = requests.get(api_url, headers=headers)\n\n# Bước 4: Nhận và xử lý dữ liệu JSON từ API\nif response.status_code == 200:\n    data = response.json()\nelse:\n    data = None\n    print(f\"Lỗi khi gửi yêu cầu GET: {response.status_code}\")\n\n# Bước 5: Phân tích và xử lý dữ liệu JSON\ndef analyze_data(data):\n    if data:\n        # Ví dụ: tính tổng giá trị của một trường cụ thể\n        total_value = 0\n        for item in data['items']:\n            total_value += item['value']\n        return total_value\n    return None\n\n# Bước 6: Hiển thị kết quả phân tích\nif data:\n    result = analyze_data(data)\n    if result is not None:\n        print(f\"Tổng giá trị của trường 'value' là: {result}\")\n    else:\n        print(\"Dữ liệu không hợp lệ hoặc không có trường 'value'\")\nelse:\n    print(\"Không nhận được dữ liệu từ API.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 244,
    "level": "Nhóm 241-250",
    "title": "244 - Viết chương trình để gửi yêu cầu PUT đến API và cập nhật dữ liệu",
    "desc": "Đề bài yêu cầu viết một chương trình Python để gửi yêu cầu PUT đến một API và cập nhật dữ liệu trên server. Chương trình cần gửi dữ liệu mới đến API để thay thế dữ liệu hiện có.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\n\n# Bước 2: Định nghĩa URL của API và dữ liệu gửi kèm\napi_url = \"https://api.example.com/data/1\"\npayload = {\n    \"key1\": \"new_value1\",\n    \"key2\": \"new_value2\"\n}\nheaders = {\n    \"Content-Type\": \"application/json\"\n}\n\n# Bước 3: Gửi yêu cầu PUT đến API\nresponse = requests.put(api_url, json=payload, headers=headers)\n\n# Bước 4: Nhận và xử lý phản hồi từ API\nif response.status_code == 200:\n    updated_data = response.json()\n    print(\"Cập nhật dữ liệu thành công.\")\n    print(\"Dữ liệu đã cập nhật:\")\n    print(updated_data)\nelse:\n    print(f\"Lỗi khi gửi yêu cầu PUT: {response.status_code}\")\n    print(\"Phản hồi từ API:\")\n    print(response.text)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 245,
    "level": "Nhóm 241-250",
    "title": "245 - Viết chương trình để gửi yêu cầu DELETE đến API và xóa dữ liệu",
    "desc": "Đề bài yêu cầu viết một chương trình Python để gửi yêu cầu DELETE đến một API và xóa dữ liệu trên server. Chương trình cần gửi yêu cầu đến API để xóa một tài nguyên cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\n\n# Bước 2: Định nghĩa URL của API\napi_url = \"https://api.example.com/data/1\"\nheaders = {\n    \"Accept\": \"application/json\"\n}\n\n# Bước 3: Gửi yêu cầu DELETE đến API\nresponse = requests.delete(api_url, headers=headers)\n\n# Bước 4: Nhận và xử lý phản hồi từ API\nif response.status_code == 200:\n    print(\"Xóa dữ liệu thành công.\")\n    print(\"Phản hồi từ API:\")\n    print(response.json())\nelif response.status_code == 204:\n    print(\"Xóa dữ liệu thành công nhưng không có nội dung trả về.\")\nelse:\n    print(f\"Lỗi khi gửi yêu cầu DELETE: {response.status_code}\")\n    print(\"Phản hồi từ API:\")\n    print(response.text)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 246,
    "level": "Nhóm 241-250",
    "title": "246 - Viết chương trình để xử lý lỗi khi gọi API",
    "desc": "Đề bài yêu cầu viết một chương trình Python để xử lý lỗi khi gọi API. Chương trình cần gửi yêu cầu HTTP (GET, POST, PUT, DELETE) đến API và xử lý các lỗi có thể xảy ra trong quá trình này, chẳng hạn như lỗi kết nối, lỗi thời gian chờ, lỗi phản hồi không thành công (4xx, 5xx).",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom requests.exceptions import HTTPError, Timeout, RequestException\n\n# Bước 2: Định nghĩa hàm để gửi yêu cầu HTTP và xử lý lỗi\ndef send_request(method, url, **kwargs):\n    try:\n        if method.upper() == 'GET':\n            response = requests.get(url, **kwargs)\n        elif method.upper() == 'POST':\n            response = requests.post(url, **kwargs)\n        elif method.upper() == 'PUT':\n            response = requests.put(url, **kwargs)\n        elif method.upper() == 'DELETE':\n            response = requests.delete(url, **kwargs)\n        else:\n            raise ValueError(\"Phương thức HTTP không hợp lệ\")\n\n        # Kiểm tra mã trạng thái HTTP\n        response.raise_for_status()\n        \n        # Trả về nội dung phản hồi JSON nếu có\n        if response.content:\n            return response.json()\n        return {\"message\": \"Thành công nhưng không có nội dung trả về.\"}\n    \n    except HTTPError as http_err:\n        return {\"error\": f\"HTTP error occurred: {http_err}\"}\n    except Timeout as timeout_err:\n        return {\"error\": f\"Timeout error occurred: {timeout_err}\"}\n    except RequestException as req_err:\n        return {\"error\": f\"Request error occurred: {req_err}\"}\n    except ValueError as val_err:\n        return {\"error\": f\"Value error occurred: {val_err}\"}\n    except Exception as err:\n        return {\"error\": f\"An error occurred: {err}\"}\n\n# Bước 3: Định nghĩa URL của API và các cấu hình khác\napi_url = \"https://api.example.com/data/1\"\nheaders = {\n    \"Accept\": \"application/json\",\n    \"Content-Type\": \"application/json\"\n}\npayload = {\n    \"key1\": \"value1\",\n    \"key2\": \"value2\"\n}\n\n# Bước 4: Gửi yêu cầu đến API và xử lý phản hồi\nmethod = 'PUT'  # Hoặc 'GET', 'POST', 'DELETE'\nresponse = send_request(method, api_url, headers=headers, json=payload)\n\n# Bước 5: Hiển thị kết quả hoặc thông báo lỗi\nprint(response)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 247,
    "level": "Nhóm 241-250",
    "title": "247 - Viết chương trình để kiểm tra trạng thái của API",
    "desc": "Đề bài yêu cầu viết một chương trình Python để kiểm tra trạng thái của API. Chương trình cần gửi yêu cầu đến API và kiểm tra mã trạng thái HTTP để xác định xem API có hoạt động bình thường hay không.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom requests.exceptions import HTTPError, Timeout, RequestException\n\n# Bước 2: Định nghĩa URL của API\napi_url = \"https://api.example.com/health\"\nheaders = {\n    \"Accept\": \"application/json\"\n}\n\n# Bước 3: Gửi yêu cầu GET đến API và xử lý lỗi\ndef check_api_status(url, headers=None):\n    try:\n        response = requests.get(url, headers=headers)\n        response.raise_for_status()\n        return {\n            \"status\": \"success\",\n            \"status_code\": response.status_code,\n            \"message\": \"API is working normally.\"\n        }\n    except HTTPError as http_err:\n        return {\n            \"status\": \"error\",\n            \"status_code\": response.status_code if response else None,\n            \"message\": f\"HTTP error occurred: {http_err}\"\n        }\n    except Timeout as timeout_err:\n        return {\n            \"status\": \"error\",\n            \"message\": f\"Timeout error occurred: {timeout_err}\"\n        }\n    except RequestException as req_err:\n        return {\n            \"status\": \"error\",\n            \"message\": f\"Request error occurred: {req_err}\"\n        }\n    except Exception as err:\n        return {\n            \"status\": \"error\",\n            \"message\": f\"An error occurred: {err}\"\n        }\n\n# Bước 4: Gửi yêu cầu đến API và kiểm tra trạng thái\nresult = check_api_status(api_url, headers=headers)\n\n# Bước 5: Hiển thị trạng thái của API\nprint(result)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 248,
    "level": "Nhóm 241-250",
    "title": "248 - Viết chương trình để xác thực người dùng khi gọi API",
    "desc": "Đề bài yêu cầu viết một chương trình Python để xác thực người dùng khi gọi API. Chương trình cần gửi yêu cầu HTTP (GET, POST, PUT, DELETE) đến API và bao gồm thông tin xác thực trong yêu cầu để đảm bảo rằng chỉ người dùng hợp lệ mới có thể truy cập vào API.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom requests.auth import HTTPBasicAuth, HTTPDigestAuth\nfrom requests.exceptions import HTTPError, Timeout, RequestException",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 249,
    "level": "Nhóm 241-250",
    "title": "249 - Viết chương trình để lấy dữ liệu thời tiết từ API",
    "desc": "Đề bài yêu cầu viết một chương trình Python để lấy dữ liệu thời tiết từ một API miễn phí. Chương trình cần gửi yêu cầu đến API để lấy dữ liệu thời tiết của các thành phố lớn ở Việt Nam và hiển thị kết quả.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 250,
    "level": "Nhóm 241-250",
    "title": "250 - Viết chương trình để lấy dữ liệu tỷ giá hối đoái từ API",
    "desc": "Đề bài yêu cầu viết một chương trình Python để lấy dữ liệu tỷ giá hối đoái từ một API. Điều này có nghĩa là chúng ta sẽ sử dụng một API dịch vụ (Application Programming Interface) để truy cập và nhận dữ liệu về tỷ giá ngoại tệ từ Internet. Sau đó, chương trình sẽ hiển thị các thông tin này ra màn hình hoặc lưu vào một định dạng cụ thể.",
    "hint": "1. **Nhập liệu**: Đọc URL của API và cặp tiền tệ mà người dùng muốn chuyển đổi.\n2. **Gửi yêu cầu HTTP**: Sử dụng thư viện `requests` để gửi yêu cầu GET tới URL API.\n3. **Xử lý phản hồi**: Kiểm tra nếu yêu cầu thành công (mã trạng thái HTTP 200).\n4. **Phân tích dữ liệu JSON**: Nếu yêu cầu thành công, phân tích dữ liệu JSON nhận được từ API.\n5. **Trích xuất tỷ giá hối đoái**: Tìm tỷ giá hối đoái của cặp tiền tệ yêu cầu từ dữ liệu JSON.\n6. **Hiển thị kết quả**: In tỷ giá hối đoái ra màn hình hoặc lưu vào tệp nếu cần.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\n\n# URL của API\napi_url = \"https://api.exchangerate-api.com/v4/latest/USD\"\n\n# Cặp tiền tệ cần chuyển đổi\nbase_currency = \"USD\"\ntarget_currency = \"VND\"\n\ntry:\n    # Gửi yêu cầu HTTP GET đến API\n    response = requests.get(api_url)\n\n    # Kiểm tra nếu yêu cầu thành công (mã trạng thái 200)\n    if response.status_code == 200:\n        # Phân tích dữ liệu JSON nhận được từ API\n        data = response.json()\n        \n        # Lấy tỷ giá hối đoái của cặp tiền tệ yêu cầu\n        exchange_rate = data['rates'].get(target_currency)\n\n        if exchange_rate:\n            # Hiển thị tỷ giá hối đoái\n            print(f\"Tỷ giá hối đoái từ {base_currency} sang {target_currency} là: {exchange_rate}\")\n        else:\n            print(f\"Không tìm thấy tỷ giá hối đoái cho {target_currency}.\")\n    else:\n        print(f\"Không thể lấy dữ liệu từ API. Mã trạng thái HTTP: {response.status_code}\")\n\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 251,
    "level": "Nhóm 251-260",
    "title": "251 - Viết chương trình để tải xuống trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để thực hiện **web scraping** cơ bản: tải xuống nội dung của một trang web và phân tích dữ liệu từ đó.\n\nWeb scraping là kỹ thuật tự động thu thập thông tin từ các trang web. Trong trường hợp này, chương trình sẽ gửi yêu cầu tới một URL, nhận về nội dung HTML và có thể trích xuất một số thông tin cụ thể từ đó.",
    "hint": "1. **Nhập liệu**: Người dùng nhập URL của trang web cần tải xuống.\n2. **Gửi yêu cầu HTTP**: Sử dụng thư viện `requests` để gửi yêu cầu GET tới URL đó.\n3. **Xử lý phản hồi**: Kiểm tra nếu yêu cầu thành công (mã trạng thái HTTP 200).\n4. **Lưu nội dung HTML**: Lưu nội dung HTML của trang web vào một tệp hoặc in ra màn hình.\n5. **Phân tích và trích xuất dữ liệu**: Sử dụng `BeautifulSoup` để phân tích cú pháp HTML và trích xuất thông tin cụ thể nếu cần.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\n# Nhập URL của trang web cần tải xuống\nurl = input(\"Nhập URL của trang web cần tải xuống: \")\n\n# Tên tệp để lưu nội dung HTML\noutput_file = \"downloaded_page.html\"\n\ntry:\n    # Gửi yêu cầu HTTP GET đến URL\n    response = requests.get(url)\n\n    # Kiểm tra nếu yêu cầu thành công (mã trạng thái 200)\n    if response.status_code == 200:\n        # Lưu nội dung HTML vào tệp\n        with open(output_file, \"w\", encoding='utf-8') as file:\n            file.write(response.text)\n        print(f\"Nội dung HTML của trang web đã được lưu vào tệp '{output_file}'.\")\n\n        # Phân tích cú pháp HTML bằng BeautifulSoup\n        soup = BeautifulSoup(response.text, 'html.parser')\n        \n        # Trích xuất và in tiêu đề trang\n        page_title = soup.title.string\n        print(f\"Tiêu đề trang web: {page_title}\")\n\n        # Trích xuất tất cả các liên kết (links) từ trang\n        links = soup.find_all('a')\n        print(\"\\nCác liên kết (links) trên trang web:\")\n        for link in links:\n            href = link.get('href')\n            text = link.get_text(strip=True)\n            print(f\"Text: {text}, URL: {href}\")\n\n        # Trích xuất các đoạn văn bản (paragraphs)\n        paragraphs = soup.find_all('p')\n        print(\"\\nCác đoạn văn bản (paragraphs) trên trang web:\")\n        for p in paragraphs:\n            print(p.get_text(strip=True))\n\n    else:\n        print(f\"Không thể tải xuống trang web. Mã trạng thái HTTP: {response.status_code}\")\n\nexcept Exception as e:\n    print(f\"Đã xảy ra lỗi: {e}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 252,
    "level": "Nhóm 251-260",
    "title": "252 - Viết chương trình để trích xuất tiêu đề của trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tiêu đề của một trang web cụ thể. Chương trình này sẽ sử dụng kỹ thuật web scraping, tức là truy cập và trích xuất dữ liệu từ một trang web.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_title(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tiêu đề trang web\n        title = soup.title.string\n\n        # Trả về tiêu đề\n        return title\n    else:\n        return None\n\n# URL của trang web cần trích xuất tiêu đề\nurl = \"http://example.com\"\ntitle = extract_title(url)\nif title:\n    print(f\"Tiêu đề của trang web là: {title}\")\nelse:\n    print(\"Không thể truy cập trang web hoặc trang web không có tiêu đề.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 253,
    "level": "Nhóm 251-260",
    "title": "253 - Viết chương trình để trích xuất tất cả các liên kết từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tất cả các liên kết (URLs) từ một trang web cụ thể mà người dùng nhập vào.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_links(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tất cả các liên kết\n        links = []\n        for link in soup.find_all('a', href=True):\n            links.append(link['href'])\n\n        # Trả về danh sách các liên kết\n        return links\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web: \")\nlinks = extract_links(url)\nif links:\n    print(\"Các liên kết trên trang web:\")\n    for link in links:\n        print(link)\nelse:\n    print(\"Không thể truy cập trang web hoặc trang web không có liên kết.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 254,
    "level": "Nhóm 251-260",
    "title": "254 - Viết chương trình để trích xuất tất cả các hình ảnh từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tất cả các hình ảnh (URLs của các hình ảnh) từ một trang web cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_images(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tất cả các hình ảnh\n        images = []\n        for img in soup.find_all('img', src=True):\n            images.append(img['src'])\n\n        # Trả về danh sách các hình ảnh\n        return images\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web: \")\nimages = extract_images(url)\nif images:\n    print(\"Các hình ảnh trên trang web:\")\n    for img in images:\n        print(img)\nelse:\n    print(\"Không thể truy cập trang web hoặc trang web không có hình ảnh.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 255,
    "level": "Nhóm 251-260",
    "title": "255 - Viết chương trình để trích xuất nội dung của một bài viết từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất nội dung của một bài viết từ một trang web cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_article_content(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất nội dung bài viết\n        # Giả định rằng nội dung bài viết nằm trong thẻ <div> với class \"article-content\"\n        article_content = soup.find('div', class_='article-content')\n\n        if article_content:\n            # Trả về nội dung bài viết dưới dạng chuỗi\n            return article_content.get_text(separator='\\n')\n        else:\n            return None\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web chứa bài viết: \")\ncontent = extract_article_content(url)\nif content:\n    print(\"Nội dung của bài viết:\")\n    print(content)\nelse:\n    print(\"Không thể truy cập trang web hoặc không tìm thấy nội dung bài viết.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 256,
    "level": "Nhóm 251-260",
    "title": "256 - Viết chương trình để trích xuất tất cả các đoạn văn từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tất cả các đoạn văn (paragraphs) từ một trang web cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_paragraphs(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tất cả các đoạn văn\n        paragraphs = []\n        for p in soup.find_all('p'):\n            paragraphs.append(p.get_text())\n\n        # Trả về danh sách các đoạn văn\n        return paragraphs\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web: \")\nparagraphs = extract_paragraphs(url)\nif paragraphs:\n    print(\"Các đoạn văn trên trang web:\")\n    for p in paragraphs:\n        print(p)\nelse:\n    print(\"Không thể truy cập trang web hoặc không tìm thấy đoạn văn.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 257,
    "level": "Nhóm 251-260",
    "title": "257 - Viết chương trình để trích xuất tất cả các bảng từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tất cả các bảng (tables) từ một trang web cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\nimport pandas as pd\n\ndef extract_tables(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tất cả các bảng\n        tables = []\n        for table in soup.find_all('table'):\n            # Chuyển đổi bảng HTML thành DataFrame của pandas\n            df = pd.read_html(str(table))[0]\n            tables.append(df)\n\n        # Trả về danh sách các bảng\n        return tables\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web: \")\ntables = extract_tables(url)\nif tables:\n    print(\"Các bảng trên trang web:\")\n    for i, table in enumerate(tables):\n        print(f\"Bảng {i+1}:\")\n        print(table)\nelse:\n    print(\"Không thể truy cập trang web hoặc không tìm thấy bảng.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 258,
    "level": "Nhóm 251-260",
    "title": "258 - Viết chương trình để trích xuất tất cả các tiêu đề từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tất cả các tiêu đề (headings) từ một trang web cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_headings(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tất cả các tiêu đề\n        headings = []\n        for heading in soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):\n            headings.append(heading.get_text().strip())\n\n        # Trả về danh sách các tiêu đề\n        return headings\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web: \")\nheadings = extract_headings(url)\nif headings:\n    print(\"Các tiêu đề trên trang web:\")\n    for heading in headings:\n        print(heading)\nelse:\n    print(\"Không thể truy cập trang web hoặc không tìm thấy tiêu đề.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 259,
    "level": "Nhóm 251-260",
    "title": "259 - Viết chương trình để trích xuất tất cả các đoạn mã nguồn từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tất cả các đoạn mã nguồn (code snippets) từ một trang web cụ thể. Các đoạn mã nguồn thường được đặt trong thẻ `<code>` hoặc `<pre>` trên trang web.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_code_snippets(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tất cả các đoạn mã nguồn\n        code_snippets = []\n        for code in soup.find_all(['code', 'pre']):\n            code_snippets.append(code.get_text())\n\n        # Trả về danh sách các đoạn mã nguồn\n        return code_snippets\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web: \")\ncode_snippets = extract_code_snippets(url)\nif code_snippets:\n    print(\"Các đoạn mã nguồn trên trang web:\")\n    for i, snippet in enumerate(code_snippets):\n        print(f\"Đoạn mã {i+1}:\")\n        print(snippet)\nelse:\n    print(\"Không thể truy cập trang web hoặc không tìm thấy đoạn mã nguồn.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 260,
    "level": "Nhóm 251-260",
    "title": "260 - Viết chương trình để trích xuất tất cả các thẻ meta từ trang web",
    "desc": "Đề bài yêu cầu viết một chương trình Python để trích xuất tất cả các thẻ meta từ một trang web cụ thể. Thẻ meta thường được sử dụng để cung cấp thông tin về trang web như mô tả, từ khóa, tác giả, v.v.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import requests\nfrom bs4 import BeautifulSoup\n\ndef extract_meta_tags(url):\n    # Gửi yêu cầu HTTP tới URL\n    response = requests.get(url)\n\n    # Kiểm tra mã trạng thái HTTP\n    if response.status_code == 200:\n        # Phân tích nội dung HTML\n        soup = BeautifulSoup(response.content, 'html.parser')\n\n        # Trích xuất tất cả các thẻ meta\n        meta_tags = []\n        for meta in soup.find_all('meta'):\n            meta_tags.append(meta.attrs)\n\n        # Trả về danh sách các thẻ meta\n        return meta_tags\n    else:\n        return None\n\n# Nhập URL của trang web từ người dùng\nurl = input(\"Nhập URL của trang web: \")\nmeta_tags = extract_meta_tags(url)\nif meta_tags:\n    print(\"Các thẻ meta trên trang web:\")\n    for i, meta in enumerate(meta_tags):\n        print(f\"Thẻ meta {i+1}: {meta}\")\nelse:\n    print(\"Không thể truy cập trang web hoặc không tìm thấy thẻ meta.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 261,
    "level": "Nhóm 261-270",
    "title": "261 - Viết chương trình để tính tổng của hai ma trận",
    "desc": "Đề bài yêu cầu chúng ta viết một chương trình Python để tính tổng của hai ma trận. Ma trận ở đây được hiểu là một mảng hai chiều.",
    "hint": "1. Đọc hai ma trận từ người dùng hoặc từ một nguồn cung cấp.\n2. Kiểm tra xem hai ma trận có cùng kích thước hay không.\n3. Tạo một ma trận mới có cùng kích thước để lưu trữ kết quả.\n4. Thực hiện phép cộng từng phần tử tương ứng của hai ma trận và lưu kết quả vào ma trận mới.\n5. Trả về ma trận kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def add_matrices(matrix1, matrix2):\n    # Kiểm tra kích thước của hai ma trận\n    if len(matrix1) != len(matrix2) or len(matrix1[0]) != len(matrix2[0]):\n        raise ValueError(\"Hai ma trận phải có cùng kích thước\")\n\n    # Tạo ma trận kết quả với kích thước tương tự\n    result_matrix = []\n    for i in range(len(matrix1)):\n        row = []\n        for j in range(len(matrix1[0])):\n            row.append(matrix1[i][j] + matrix2[i][j])\n        result_matrix.append(row)\n\n    return result_matrix\n\n# Ví dụ về cách sử dụng hàm\nmatrix1 = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\n\nmatrix2 = [\n    [9, 8, 7],\n    [6, 5, 4],\n    [3, 2, 1]\n]\n\nresult = add_matrices(matrix1, matrix2)\nfor row in result:\n    print(row)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 262,
    "level": "Nhóm 261-270",
    "title": "262 - Viết chương trình để tính hiệu của hai ma trận",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tính hiệu của hai ma trận. Tức là, chương trình sẽ nhận hai ma trận làm đầu vào và trả về một ma trận mới, mà mỗi phần tử của ma trận này là hiệu của các phần tử tương ứng của hai ma trận đầu vào.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def subtract_matrices(A, B):\n    # Kiểm tra kích thước ma trận\n    if len(A) != len(B) or len(A[0]) != len(B[0]):\n        raise ValueError(\"Hai ma trận phải có cùng kích thước\")\n\n    # Khởi tạo ma trận kết quả với cùng kích thước\n    rows = len(A)\n    cols = len(A[0])\n    C = [[0 for _ in range(cols)] for _ in range(rows)]\n\n    # Tính hiệu của từng phần tử\n    for i in range(rows):\n        for j in range(cols):\n            C[i][j] = A[i][j] - B[i][j]\n\n    return C\n\n# Ví dụ sử dụng\nA = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\n\nB = [\n    [9, 8, 7],\n    [6, 5, 4],\n    [3, 2, 1]\n]\n\nresult = subtract_matrices(A, B)\nfor row in result:\n    print(row)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 263,
    "level": "Nhóm 261-270",
    "title": "263 - Viết chương trình để tính tích của hai ma trận",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tính tích của hai ma trận. Chương trình sẽ nhận hai ma trận làm đầu vào và trả về một ma trận mới, mà mỗi phần tử của ma trận này là tích của các hàng và cột tương ứng của hai ma trận đầu vào.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def multiply_matrices(A, B):\n    # Kiểm tra kích thước ma trận\n    if len(A[0]) != len(B):\n        raise ValueError(\"Số cột của ma trận A phải bằng số hàng của ma trận B\")\n\n    # Khởi tạo ma trận kết quả với kích thước (số hàng của A) x (số cột của B)\n    m = len(A)\n    n = len(A[0])\n    p = len(B[0])\n    C = [[0 for _ in range(p)] for _ in range(m)]\n\n    # Tính tích của từng phần tử\n    for i in range(m):\n        for j in range(p):\n            for k in range(n):\n                C[i][j] += A[i][k] * B[k][j]\n\n    return C\n\n# Ví dụ sử dụng\nA = [\n    [1, 2, 3],\n    [4, 5, 6]\n]\n\nB = [\n    [7, 8],\n    [9, 10],\n    [11, 12]\n]\n\nresult = multiply_matrices(A, B)\nfor row in result:\n    print(row)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 264,
    "level": "Nhóm 261-270",
    "title": "264 - Viết chương trình để tính định thức của một ma trận",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tính định thức của một ma trận vuông. Định thức của một ma trận vuông là một giá trị số có thể được tính toán từ các phần tử của ma trận, thường dùng trong các phép biến đổi tuyến tính và giải hệ phương trình tuyến tính.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import numpy as np\n\ndef calculate_determinant(matrix):\n    # Kiểm tra ma trận có vuông không\n    if len(matrix) != len(matrix[0]):\n        raise ValueError(\"Ma trận phải là ma trận vuông\")\n\n    # Sử dụng numpy để tính định thức\n    det = np.linalg.det(matrix)\n    return det\n\n# Ví dụ sử dụng\nA = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\n\nresult = calculate_determinant(A)\nprint(f\"Định thức của ma trận là: {result}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 265,
    "level": "Nhóm 261-270",
    "title": "265 - Viết chương trình để tính ma trận nghịch đảo của một ma trận",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tính ma trận nghịch đảo của một ma trận vuông. Ma trận nghịch đảo của một ma trận `A` là ma trận `A^{-1}` sao cho `A x A^{-1} = I`, trong đó `I` là ma trận đơn vị.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import numpy as np\n\ndef invert_matrix(matrix):\n    # Kiểm tra ma trận có vuông không\n    if len(matrix) != len(matrix[0]):\n        raise ValueError(\"Ma trận phải là ma trận vuông\")\n\n    # Tính định thức của ma trận\n    det = np.linalg.det(matrix)\n    if det == 0:\n        raise ValueError(\"Ma trận không khả nghịch (định thức bằng 0)\")\n\n    # Tính ma trận nghịch đảo\n    inv_matrix = np.linalg.inv(matrix)\n    return inv_matrix\n\n# Ví dụ sử dụng\nA = [\n    [1, 2, 3],\n    [0, 1, 4],\n    [5, 6, 0]\n]\n\nresult = invert_matrix(A)\nprint(\"Ma trận nghịch đảo là:\")\nprint(result)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 266,
    "level": "Nhóm 261-270",
    "title": "266 - Viết chương trình để tính ma trận chuyển vị của một ma trận",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tính ma trận chuyển vị của một ma trận. Ma trận chuyển vị của một ma trận `A` là ma trận được tạo ra bằng cách đổi chỗ các hàng và cột của `A`.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def transpose_matrix(matrix):\n    # Lấy kích thước của ma trận gốc\n    rows = len(matrix)\n    cols = len(matrix[0])\n\n    # Tạo ma trận mới với số hàng và số cột đảo ngược\n    transpose = [[0 for _ in range(rows)] for _ in range(cols)]\n\n    # Gán giá trị vào ma trận chuyển vị\n    for i in range(rows):\n        for j in range(cols):\n            transpose[j][i] = matrix[i][j]\n\n    return transpose\n\n# Ví dụ sử dụng\nA = [\n    [1, 2, 3],\n    [4, 5, 6]\n]\n\nresult = transpose_matrix(A)\nprint(\"Ma trận chuyển vị là:\")\nfor row in result:\n    print(row)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 267,
    "level": "Nhóm 261-270",
    "title": "267 - Viết chương trình để tính hạng của một ma trận",
    "desc": "Đề bài yêu cầu viết một chương trình Python để tính hạng của một ma trận. Hạng của một ma trận là số lượng các hàng hoặc cột độc lập tuyến tính tối đa của ma trận đó.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import numpy as np\n\ndef rank_of_matrix(matrix):\n    # Chuyển ma trận thành dạng numpy array\n    np_matrix = np.array(matrix)\n\n    # Sử dụng numpy để tính hạng của ma trận\n    rank = np.linalg.matrix_rank(np_matrix)\n    return rank\n\n# Ví dụ sử dụng\nA = [\n    [10, 20, 10],\n    [-20, -30, 10],\n    [30, 50, 0]\n]\n\nresult = rank_of_matrix(A)\nprint(f\"Hạng của ma trận là: {result}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 268,
    "level": "Nhóm 261-270",
    "title": "268 - Viết chương trình để kiểm tra một ma trận có phải là ma trận đơn vị không",
    "desc": "Đề bài yêu cầu viết một chương trình Python để kiểm tra xem một ma trận có phải là ma trận đơn vị hay không. Ma trận đơn vị là một ma trận vuông có các phần tử trên đường chéo chính bằng 1 và các phần tử khác bằng 0.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_identity_matrix(matrix):\n    # Kiểm tra ma trận có vuông không\n    n = len(matrix)\n    for row in matrix:\n        if len(row) != n:\n            return False\n\n    # Kiểm tra các phần tử của ma trận\n    for i in range(n):\n        for j in range(n):\n            if i == j:\n                if matrix[i][j] != 1:\n                    return False\n            else:\n                if matrix[i][j] != 0:\n                    return False\n\n    return True\n\n# Ví dụ sử dụng\nA = [\n    [1, 0, 0],\n    [0, 1, 0],\n    [0, 0, 1]\n]\n\nB = [\n    [1, 0, 0],\n    [0, 0, 0],\n    [0, 0, 1]\n]\n\nprint(\"Ma trận A là ma trận đơn vị:\", is_identity_matrix(A))  # Output: True\nprint(\"Ma trận B là ma trận đơn vị:\", is_identity_matrix(B))  # Output: False",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 269,
    "level": "Nhóm 261-270",
    "title": "269 - Viết chương trình để kiểm tra một ma trận có phải là ma trận đối xứng không",
    "desc": "Đề bài yêu cầu viết một chương trình Python để kiểm tra xem một ma trận có phải là ma trận đối xứng hay không. Ma trận đối xứng là một ma trận vuông mà phần tử `a(i)(j)` bằng phần tử `a(j)(i)` với mọi `i` và `j`.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_symmetric_matrix(matrix):\n    # Kiểm tra ma trận có vuông không\n    n = len(matrix)\n    for row in matrix:\n        if len(row) != n:\n            return False\n\n    # Kiểm tra tính đối xứng\n    for i in range(n):\n        for j in range(n):\n            if matrix[i][j] != matrix[j][i]:\n                return False\n\n    return True\n\n# Ví dụ sử dụng\nA = [\n    [1, 2, 3],\n    [2, 4, 5],\n    [3, 5, 6]\n]\n\nB = [\n    [1, 2, 3],\n    [2, 4, 5],\n    [3, 6, 6]\n]\n\nprint(\"Ma trận A là ma trận đối xứng:\", is_symmetric_matrix(A))  # Output: True\nprint(\"Ma trận B là ma trận đối xứng:\", is_symmetric_matrix(B))  # Output: False",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 270,
    "level": "Nhóm 261-270",
    "title": "270 - Viết chương trình để kiểm tra một ma trận có phải là ma trận tam giác trên không",
    "desc": "Đề bài yêu cầu viết một chương trình Python để kiểm tra xem một ma trận có phải là ma trận tam giác trên hay không. Ma trận tam giác trên là một ma trận vuông mà tất cả các phần tử nằm dưới đường chéo chính đều bằng 0.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "def is_upper_triangular(matrix):\n    # Kiểm tra ma trận có vuông không\n    n = len(matrix)\n    for row in matrix:\n        if len(row) != n:\n            return False\n\n    # Kiểm tra các phần tử dưới đường chéo chính\n    for i in range(n):\n        for j in range(i):\n            if matrix[i][j] != 0:\n                return False\n\n    return True\n\n# Ví dụ sử dụng\nA = [\n    [1, 2, 3],\n    [0, 4, 5],\n    [0, 0, 6]\n]\n\nB = [\n    [1, 2, 3],\n    [0, 4, 5],\n    [7, 0, 6]\n]\n\nprint(\"Ma trận A là ma trận tam giác trên:\", is_upper_triangular(A))  # Output: True\nprint(\"Ma trận B là ma trận tam giác trên:\", is_upper_triangular(B))  # Output: False",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 271,
    "level": "Nhóm 271-280",
    "title": "271 - Viết chương trình để vẽ hình vuông bằng Turtle",
    "desc": "Bài toán yêu cầu chúng ta sử dụng thư viện Turtle trong Python để vẽ một hình vuông. Turtle là một thư viện đồ họa cơ bản giúp chúng ta vẽ các hình cơ bản bằng cách điều khiển \"con rùa\" di chuyển trên màn hình. Để vẽ một hình vuông, chúng ta cần di chuyển \"con rùa\" theo bốn cạnh của hình vuông.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Định nghĩa các bước để vẽ hình vuông:\n   - Di chuyển về phía trước một khoảng cố định.\n   - Quay 90 độ.\n   - Lặp lại bốn lần để hoàn thành bốn cạnh của hình vuông.\n4. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ hình vuông bằng Turtle\")\n\n# Tạo đối tượng Turtle\nsquare_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\nsquare_turtle.speed(1)\n\n# Vẽ hình vuông\nfor _ in range(4):\n    square_turtle.forward(100)  # Di chuyển về phía trước 100 đơn vị\n    square_turtle.right(90)     # Quay 90 độ sang phải\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\nsquare_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 272,
    "level": "Nhóm 271-280",
    "title": "272 - Viết chương trình để vẽ hình tam giác bằng Turtle",
    "desc": "Bài toán yêu cầu chúng ta sử dụng thư viện Turtle trong Python để vẽ một hình tam giác đều. Với Turtle, chúng ta sẽ điều khiển \"con rùa\" di chuyển theo các cạnh của tam giác và quay một góc cụ thể để tạo ra các đỉnh của tam giác.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Định nghĩa các bước để vẽ hình tam giác đều:\n   - Di chuyển về phía trước một khoảng cố định.\n   - Quay 120 độ (góc ngoài của tam giác đều).\n   - Lặp lại ba lần để hoàn thành ba cạnh của tam giác.\n4. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ hình tam giác bằng Turtle\")\n\n# Tạo đối tượng Turtle\ntriangle_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\ntriangle_turtle.speed(1)\n\n# Vẽ hình tam giác đều\nfor _ in range(3):\n    triangle_turtle.forward(100)  # Di chuyển về phía trước 100 đơn vị\n    triangle_turtle.left(120)     # Quay 120 độ sang trái\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\ntriangle_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 273,
    "level": "Nhóm 271-280",
    "title": "273 - Viết chương trình để vẽ hình tròn bằng Turtle",
    "desc": "Bài toán yêu cầu chúng ta sử dụng thư viện Turtle trong Python để vẽ một hình tròn. Turtle hỗ trợ các phương pháp để vẽ các hình tròn hoặc cung tròn, làm cho việc này trở nên rất đơn giản.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Sử dụng phương thức `circle()` của đối tượng Turtle để vẽ hình tròn.\n4. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ hình tròn bằng Turtle\")\n\n# Tạo đối tượng Turtle\ncircle_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\ncircle_turtle.speed(1)\n\n# Vẽ hình tròn với bán kính 100 đơn vị\ncircle_turtle.circle(100)\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\ncircle_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 274,
    "level": "Nhóm 271-280",
    "title": "274 - Viết chương trình để vẽ hình ngôi sao bằng Turtle",
    "desc": "Bài toán yêu cầu chúng ta sử dụng thư viện Turtle trong Python để vẽ một hình ngôi sao. Turtle cung cấp các công cụ để dễ dàng điều khiển \"con rùa\" vẽ các hình dạng phức tạp. Để vẽ một hình ngôi sao, chúng ta sẽ điều khiển Turtle di chuyển theo các đoạn thẳng kết nối các đỉnh của ngôi sao.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Định nghĩa các bước để vẽ hình ngôi sao:\n   - Di chuyển về phía trước một khoảng cố định.\n   - Quay 144 độ để tạo góc giữa các cạnh của ngôi sao.\n   - Lặp lại năm lần để hoàn thành ngôi sao.\n4. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ hình ngôi sao bằng Turtle\")\n\n# Tạo đối tượng Turtle\nstar_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\nstar_turtle.speed(2)\n\n# Vẽ hình ngôi sao\nfor _ in range(5):\n    star_turtle.forward(150)  # Di chuyển về phía trước 150 đơn vị\n    star_turtle.right(144)    # Quay 144 độ sang phải\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\nstar_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 275,
    "level": "Nhóm 271-280",
    "title": "275 - Viết chương trình để vẽ hình lục giác bằng Turtle",
    "desc": "Bài toán yêu cầu chúng ta sử dụng thư viện Turtle trong Python để vẽ một hình lục giác đều. Với Turtle, chúng ta sẽ điều khiển \"con rùa\" di chuyển theo các cạnh của lục giác và quay một góc cụ thể để tạo ra các đỉnh của lục giác.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Định nghĩa các bước để vẽ hình lục giác đều:\n   - Di chuyển về phía trước một khoảng cố định.\n   - Quay 60 độ để tạo góc giữa các cạnh của lục giác.\n   - Lặp lại sáu lần để hoàn thành sáu cạnh của lục giác.\n4. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ hình lục giác bằng Turtle\")\n\n# Tạo đối tượng Turtle\nhexagon_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\nhexagon_turtle.speed(2)\n\n# Vẽ hình lục giác đều\nfor _ in range(6):\n    hexagon_turtle.forward(100)  # Di chuyển về phía trước 100 đơn vị\n    hexagon_turtle.left(60)      # Quay 60 độ sang trái\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\nhexagon_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 276,
    "level": "Nhóm 271-280",
    "title": "276 - Viết chương trình để vẽ hình ngũ giác bằng Turtle",
    "desc": "Bài toán yêu cầu chúng ta sử dụng thư viện Turtle trong Python để vẽ một hình ngũ giác đều. Với Turtle, chúng ta sẽ điều khiển \"con rùa\" di chuyển theo các cạnh của ngũ giác và quay một góc cụ thể để tạo ra các đỉnh của ngũ giác.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Định nghĩa các bước để vẽ hình ngũ giác đều:\n   - Di chuyển về phía trước một khoảng cố định.\n   - Quay 72 độ để tạo góc giữa các cạnh của ngũ giác.\n   - Lặp lại năm lần để hoàn thành năm cạnh của ngũ giác.\n4. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ hình ngũ giác bằng Turtle\")\n\n# Tạo đối tượng Turtle\npentagon_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\npentagon_turtle.speed(2)\n\n# Vẽ hình ngũ giác đều\nfor _ in range(5):\n    pentagon_turtle.forward(100)  # Di chuyển về phía trước 100 đơn vị\n    pentagon_turtle.left(72)      # Quay 72 độ sang trái\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\npentagon_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 277,
    "level": "Nhóm 271-280",
    "title": "277 - Viết chương trình để vẽ đường tròn lồng vào nhau bằng Turtle",
    "desc": "Bài toán yêu cầu chúng ta sử dụng thư viện Turtle trong Python để vẽ các đường tròn lồng vào nhau. Điều này có nghĩa là chúng ta sẽ vẽ nhiều đường tròn, mỗi đường tròn sẽ được đặt bên trong hoặc xung quanh các đường tròn khác, tạo ra một hiệu ứng thị giác thú vị.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Định nghĩa các bước để vẽ các đường tròn lồng vào nhau:\n   - Vẽ một đường tròn với bán kính ban đầu.\n   - Di chuyển Turtle để vẽ đường tròn tiếp theo ở vị trí mới mà không trùng lặp hoàn toàn với đường tròn trước.\n   - Thay đổi kích thước hoặc vị trí của mỗi đường tròn để tạo ra hiệu ứng lồng vào nhau.\n4. Lặp lại quá trình để vẽ nhiều đường tròn.\n5. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ các đường tròn lồng vào nhau bằng Turtle\")\n\n# Tạo đối tượng Turtle\nnested_circle_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\nnested_circle_turtle.speed(2)\n\n# Thiết lập bán kính ban đầu\ninitial_radius = 50\n\n# Số lượng đường tròn\nnum_circles = 5\n\n# Khoảng cách giữa các tâm của các đường tròn lồng vào nhau\ndistance_between_circles = 30\n\n# Vẽ các đường tròn lồng vào nhau\nfor i in range(num_circles):\n    nested_circle_turtle.penup()                # Nhấc bút để di chuyển không vẽ\n    nested_circle_turtle.goto(0, -initial_radius - i * distance_between_circles)  # Di chuyển đến vị trí mới\n    nested_circle_turtle.pendown()              # Hạ bút để bắt đầu vẽ\n    nested_circle_turtle.circle(initial_radius + i * distance_between_circles)    # Vẽ đường tròn với bán kính thay đổi\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\nnested_circle_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 278,
    "level": "Nhóm 271-280",
    "title": "278 - Viết chương trình để vẽ các đường thẳng song song bằng Turtle",
    "desc": "Bài toán yêu cầu sử dụng thư viện Turtle trong Python để vẽ các đường thẳng song song. Chúng ta sẽ điều khiển \"con rùa\" Turtle để vẽ nhiều đường thẳng, với mỗi đường thẳng được cách đều nhau.",
    "hint": "1. Khởi tạo thư viện Turtle.\n2. Tạo một đối tượng Turtle.\n3. Định nghĩa các bước để vẽ các đường thẳng song song:\n   - Di chuyển Turtle đến vị trí bắt đầu của mỗi đường thẳng.\n   - Vẽ một đường thẳng theo hướng xác định (hướng ngang hoặc dọc).\n   - Lặp lại quá trình để vẽ nhiều đường thẳng, cách đều nhau.\n4. Chạy chương trình để hiển thị kết quả.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\n# Thiết lập màn hình\nscreen = turtle.Screen()\nscreen.title(\"Vẽ các đường thẳng song song bằng Turtle\")\n\n# Tạo đối tượng Turtle\nparallel_lines_turtle = turtle.Turtle()\n\n# Thiết lập tốc độ vẽ\nparallel_lines_turtle.speed(2)\n\n# Số lượng đường thẳng song song\nnum_lines = 10\n\n# Khoảng cách giữa các đường thẳng\ndistance_between_lines = 20\n\n# Độ dài của mỗi đường thẳng\nline_length = 300\n\n# Vẽ các đường thẳng song song\nfor i in range(num_lines):\n    parallel_lines_turtle.penup()                # Nhấc bút để di chuyển không vẽ\n    parallel_lines_turtle.goto(-line_length / 2, -100 + i * distance_between_lines)  # Di chuyển đến vị trí mới\n    parallel_lines_turtle.pendown()              # Hạ bút để bắt đầu vẽ\n    parallel_lines_turtle.forward(line_length)   # Vẽ đường thẳng với chiều dài xác định\n\n# Ẩn đối tượng Turtle sau khi vẽ xong\nparallel_lines_turtle.hideturtle()\n\n# Giữ màn hình để xem kết quả\nscreen.mainloop()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 279,
    "level": "Nhóm 271-280",
    "title": "279 - Viết chương trình để vẽ các hình chữ nhật lồng vào nhau bằng Turtle",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python sử dụng thư viện Turtle để vẽ các hình chữ nhật lồng vào nhau. Mục tiêu là tạo ra một hình ảnh với các hình chữ nhật lồng vào nhau, mỗi hình có kích thước nhỏ hơn và nằm bên trong hình trước đó.",
    "hint": "1. Khởi tạo Turtle.\n2. Vẽ hình chữ nhật ban đầu với kích thước được cung cấp.\n3. Giảm kích thước của hình chữ nhật.\n4. Dịch chuyển Turtle để chuẩn bị vẽ hình chữ nhật tiếp theo (nhỏ hơn và nằm bên trong hình hiện tại).\n5. Lặp lại các bước 2-4 cho đến khi vẽ đủ số lượng hình chữ nhật.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\ndef draw_rectangle(t, width, height):\n    for _ in range(2):\n        t.forward(width)\n        t.right(90)\n        t.forward(height)\n        t.right(90)\n\ndef nested_rectangles(initial_width, initial_height, num_rectangles, decrement):\n    screen = turtle.Screen()\n    t = turtle.Turtle()\n\n    width = initial_width\n    height = initial_height\n\n    for _ in range(num_rectangles):\n        draw_rectangle(t, width, height)\n        width -= decrement\n        height -= decrement\n        t.penup()\n        t.goto(t.xcor() + decrement / 2, t.ycor() - decrement / 2)\n        t.pendown()\n\n    screen.mainloop()\n\n# Tham số đầu vào: Kích thước ban đầu, số lượng hình chữ nhật, độ giảm kích thước\nnested_rectangles(200, 100, 10, 10)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 280,
    "level": "Nhóm 271-280",
    "title": "280 - Viết chương trình để vẽ hoa bằng Turtle",
    "desc": "Đề bài yêu cầu viết một chương trình bằng Python sử dụng thư viện Turtle để vẽ một bông hoa. Chúng ta sẽ sử dụng các vòng lặp và các hàm cơ bản của Turtle để vẽ các cánh hoa và tâm hoa.",
    "hint": "1. Khởi tạo Turtle.\n2. Vẽ từng cánh hoa bằng cách sử dụng vòng lặp.\n3. Di chuyển Turtle để chuẩn bị vẽ cánh hoa tiếp theo.\n4. Tùy chọn: Vẽ tâm của bông hoa.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import turtle\n\ndef draw_petal(t, radius):\n    t.circle(radius, 60)  # Vẽ cung tròn 60 độ\n    t.left(120)           # Quay trái 120 độ để vẽ cánh đối xứng\n    t.circle(radius, 60)\n    t.left(120)           # Quay trái 120 độ để trở lại vị trí ban đầu\n\ndef draw_flower(num_petals, radius):\n    screen = turtle.Screen()\n    t = turtle.Turtle()\n    t.speed(10)  # Tăng tốc độ vẽ\n\n    for _ in range(num_petals):\n        draw_petal(t, radius)\n        t.left(360 / num_petals)  # Quay trái để chuẩn bị vẽ cánh hoa tiếp theo\n\n    t.hideturtle()  # Ẩn con trỏ sau khi vẽ xong\n    screen.mainloop()\n\n# Tham số đầu vào: Số lượng cánh hoa và bán kính của cánh\ndraw_flower(12, 100)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 281,
    "level": "Nhóm 281-290",
    "title": "281 - Viết chương trình để tính trung bình, median và mode của một danh sách số",
    "desc": "Bạn cần viết một chương trình Python để tính toán ba đại lượng thống kê cơ bản của một danh sách số: trung bình (mean), trung vị (median), và giá trị thường gặp nhất (mode).",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import statistics\n\ndef calculate_statistics(numbers):\n    mean = statistics.mean(numbers)\n    median = statistics.median(numbers)\n    try:\n        mode = statistics.mode(numbers)\n    except statistics.StatisticsError:\n        mode = \"No unique mode\"\n\n    return mean, median, mode\n\n# Ví dụ sử dụng\nnumbers = [1, 2, 2, 3, 4]\nmean, median, mode = calculate_statistics(numbers)\nprint(\"Mean:\", mean)\nprint(\"Median:\", median)\nprint(\"Mode:\", mode)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 282,
    "level": "Nhóm 281-290",
    "title": "282 - Viết chương trình để tính phương sai và độ lệch chuẩn của một danh sách số",
    "desc": "Bạn cần viết một chương trình Python để tính phương sai (variance) và độ lệch chuẩn (standard deviation) của một danh sách số.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import statistics\n\ndef calculate_variance_and_std_dev(numbers):\n    variance = statistics.variance(numbers)\n    std_dev = statistics.stdev(numbers)\n\n    return variance, std_dev\n\n# Ví dụ sử dụng\nnumbers = [1, 2, 2, 3, 4]\nvariance, std_dev = calculate_variance_and_std_dev(numbers)\nprint(\"Variance:\", variance)\nprint(\"Standard Deviation:\", std_dev)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 283,
    "level": "Nhóm 281-290",
    "title": "283 - Viết chương trình để vẽ biểu đồ phân phối của một danh sách số",
    "desc": "Bạn cần viết một chương trình Python để vẽ biểu đồ phân phối (distribution plot) của một danh sách số. Biểu đồ phân phối thường được sử dụng để hiển thị cách các giá trị trong một tập dữ liệu phân bố.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ndef plot_distribution(numbers):\n    sns.histplot(numbers, kde=True)\n    plt.title('Distribution Plot')\n    plt.xlabel('Value')\n    plt.ylabel('Frequency')\n    plt.show()\n\n# Ví dụ sử dụng\nnumbers = [1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 5, 5, 6, 7, 8]\nplot_distribution(numbers)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 284,
    "level": "Nhóm 281-290",
    "title": "284 - Viết chương trình để vẽ biểu đồ boxplot của một danh sách số",
    "desc": "Bạn cần viết một chương trình Python để vẽ biểu đồ boxplot của một danh sách số. Biểu đồ boxplot giúp hiển thị sự phân bố của dữ liệu thông qua các giá trị như median, quartiles, và potential outliers.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ndef plot_boxplot(numbers):\n    sns.boxplot(data=numbers)\n    plt.title('Boxplot')\n    plt.xlabel('Value')\n    plt.show()\n\n# Ví dụ sử dụng\nnumbers = [1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 5, 5, 6, 7, 8]\nplot_boxplot(numbers)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 285,
    "level": "Nhóm 281-290",
    "title": "285 - Viết chương trình để vẽ biểu đồ scatterplot của hai danh sách số",
    "desc": "Bạn cần viết một chương trình Python để vẽ biểu đồ scatterplot (biểu đồ phân tán) của hai danh sách số. Biểu đồ scatterplot giúp hiển thị mối quan hệ giữa hai biến số.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\ndef plot_scatterplot(x, y):\n    plt.figure(figsize=(8, 6))\n    plt.scatter(x, y)\n    plt.title('Scatterplot')\n    plt.xlabel('X values')\n    plt.ylabel('Y values')\n    plt.grid(True)\n    plt.show()\n\n# Ví dụ sử dụng\nx = [1, 2, 3, 4, 5, 6, 7, 8, 9]\ny = [2, 3, 5, 7, 11, 13, 17, 19, 23]\nplot_scatterplot(x, y)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 286,
    "level": "Nhóm 281-290",
    "title": "286 - Viết chương trình để tính ma trận tương quan của hai danh sách số",
    "desc": "Bạn cần viết một chương trình Python để tính ma trận tương quan (correlation matrix) của hai danh sách số. Ma trận tương quan giúp hiểu được mối quan hệ giữa các biến số, với các giá trị dao động từ -1 đến 1, chỉ ra mức độ và hướng của mối quan hệ.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import numpy as np\nimport pandas as pd\n\ndef calculate_correlation_matrix(x, y):\n    data = {'X': x, 'Y': y}\n    df = pd.DataFrame(data)\n    correlation_matrix = df.corr()\n    return correlation_matrix\n\n# Ví dụ sử dụng\nx = [1, 2, 3, 4, 5, 6, 7, 8, 9]\ny = [2, 3, 5, 7, 11, 13, 17, 19, 23]\ncorrelation_matrix = calculate_correlation_matrix(x, y)\nprint(correlation_matrix)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 287,
    "level": "Nhóm 281-290",
    "title": "287 - Viết chương trình để thực hiện phân tích hồi quy đơn giản",
    "desc": "Bạn cần viết một chương trình Python để thực hiện phân tích hồi quy đơn giản. Hồi quy đơn giản là một kỹ thuật thống kê để tìm mối quan hệ giữa hai biến số, trong đó một biến độc lập (predictor) và một biến phụ thuộc (response).",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.linear_model import LinearRegression\n\ndef simple_linear_regression(x, y):\n    # Chuyển đổi dữ liệu đầu vào thành mảng numpy và reshape để phù hợp với mô hình scikit-learn\n    x = np.array(x).reshape(-1, 1)\n    y = np.array(y)\n\n    # Khởi tạo mô hình hồi quy tuyến tính\n    model = LinearRegression()\n\n    # Huấn luyện mô hình\n    model.fit(x, y)\n\n    # Lấy hệ số hồi quy\n    slope = model.coef_[1]\n    intercept = model.intercept_\n\n    # Tính toán R-squared\n    r_squared = model.score(x, y)\n\n    return slope, intercept, r_squared\n\n# Ví dụ sử dụng\nx = [1, 2, 3, 4, 5, 6, 7, 8, 9]\ny = [2, 3, 5, 7, 11, 13, 17, 19, 23]\nslope, intercept, r_squared = simple_linear_regression(x, y)\nprint(f\"Slope: {slope}\")\nprint(f\"Intercept: {intercept}\")\nprint(f\"R-squared: {r_squared}\")\n\n# Vẽ biểu đồ\nplt.scatter(x, y, color='blue', label='Data points')\nplt.plot(x, np.array(x) * slope + intercept, color='red', label='Regression line')\nplt.xlabel('X values')\nplt.ylabel('Y values')\nplt.title('Simple Linear Regression')\nplt.legend()\nplt.show()",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 288,
    "level": "Nhóm 281-290",
    "title": "288 - Viết chương trình để thực hiện phân tích hồi quy đa biến",
    "desc": "Bạn cần viết một chương trình Python để thực hiện phân tích hồi quy đa biến (multiple regression). Hồi quy đa biến là một kỹ thuật thống kê để tìm mối quan hệ giữa một biến phụ thuộc và nhiều biến độc lập.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import numpy as np\nimport pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\ndef multiple_linear_regression(X, y):\n    # Chuyển đổi dữ liệu đầu vào thành mảng numpy\n    X = np.array(X)\n    y = np.array(y)\n\n    # Khởi tạo mô hình hồi quy tuyến tính\n    model = LinearRegression()\n\n    # Huấn luyện mô hình\n    model.fit(X, y)\n\n    # Lấy hệ số hồi quy và intercept\n    coefficients = model.coef_\n    intercept = model.intercept_\n\n    # Tính toán R-squared\n    r_squared = model.score(X, y)\n\n    return coefficients, intercept, r_squared\n\n# Ví dụ sử dụng\nX = [\n    [1, 2, 3],\n    [2, 3, 4],\n    [3, 4, 5],\n    [4, 5, 6],\n    [5, 6, 7],\n    [6, 7, 8],\n    [7, 8, 9],\n    [8, 9, 10],\n    [9, 10, 11]\n]\ny = [2, 3, 5, 7, 11, 13, 17, 19, 23]\n\ncoefficients, intercept, r_squared = multiple_linear_regression(X, y)\nprint(f\"Coefficients: {coefficients}\")\nprint(f\"Intercept: {intercept}\")\nprint(f\"R-squared: {r_squared}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 289,
    "level": "Nhóm 281-290",
    "title": "289 - Viết chương trình để phân tích dữ liệu sử dụng Pandas",
    "desc": "Bạn cần viết một chương trình Python để phân tích dữ liệu sử dụng thư viện Pandas. Pandas là một thư viện mạnh mẽ cho việc thao tác và phân tích dữ liệu.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import pandas as pd\n\ndef load_data(file_path):\n    \"\"\"Load data from a CSV file into a Pandas DataFrame.\"\"\"\n    df = pd.read_csv(file_path)\n    return df\n\ndef display_basic_info(df):\n    \"\"\"Display basic information and descriptive statistics of the DataFrame.\"\"\"\n    print(\"DataFrame Information:\")\n    print(df.info())\n    print(\"\\nDescriptive Statistics:\")\n    print(df.describe())\n\ndef handle_missing_data(df):\n    \"\"\"Handle missing data by filling them with the mean of each column.\"\"\"\n    df_filled = df.fillna(df.mean())\n    return df_filled\n\ndef group_and_aggregate(df, group_by_column, agg_column, agg_func):\n    \"\"\"Group the DataFrame by a column and aggregate using a specified function.\"\"\"\n    grouped_df = df.groupby(group_by_column)[agg_column].agg(agg_func)\n    return grouped_df\n\n# Load data\nfile_path = 'data.csv'  # Đường dẫn tới tệp CSV của bạn\ndf = load_data(file_path)\n\n# Display basic info and statistics\ndisplay_basic_info(df)\n\n# Handle missing data\ndf_filled = handle_missing_data(df)\n\n# Group and aggregate data\ngroup_by_column = 'Category'  # Cột để nhóm\nagg_column = 'Value'         # Cột để tổng hợp\nagg_func = 'mean'            # Hàm tổng hợp\ngrouped_df = group_and_aggregate(df_filled, group_by_column, agg_column, agg_func)\n\nprint(\"\\nGrouped and Aggregated Data:\")\nprint(grouped_df)",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 290,
    "level": "Nhóm 281-290",
    "title": "290 - Viết chương trình để phân tích dữ liệu sử dụng Numpy",
    "desc": "Bạn cần viết một chương trình Python để phân tích dữ liệu sử dụng thư viện NumPy. NumPy là một thư viện mạnh mẽ cho các phép toán số học và thống kê trên mảng và ma trận.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import numpy as np\n\ndef analyze_data(data):\n    # Chuyển đổi dữ liệu đầu vào thành mảng numpy\n    data = np.array(data)\n\n    # Tính toán các giá trị thống kê cơ bản\n    mean = np.mean(data)\n    variance = np.var(data)\n    std_deviation = np.std(data)\n    median = np.median(data)\n    min_value = np.min(data)\n    max_value = np.max(data)\n    sum_value = np.sum(data)\n\n    return {\n        \"mean\": mean,\n        \"variance\": variance,\n        \"std_deviation\": std_deviation,\n        \"median\": median,\n        \"min_value\": min_value,\n        \"max_value\": max_value,\n        \"sum_value\": sum_value\n    }\n\n# Ví dụ sử dụng\ndata = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nstatistics = analyze_data(data)\n\nprint(\"Data Analysis Results:\")\nfor key, value in statistics.items():\n    print(f\"{key}: {value}\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 291,
    "level": "Nhóm 291-300",
    "title": "291 - Viết chương trình để đọc một ảnh từ file",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để đọc một ảnh từ file. Việc đọc ảnh là một bước cơ bản trong xử lý ảnh, thường được thực hiện bằng cách sử dụng các thư viện phổ biến như OpenCV hoặc PIL (Pillow) trong Python. Chúng ta sẽ triển khai chương trình để có thể đọc và hiển thị ảnh từ một file cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2  # Thư viện OpenCV để xử lý ảnh\n\n# Đường dẫn tới file ảnh\nimage_path = 'path/to/your/image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Hiển thị ảnh sử dụng OpenCV\n    cv2.imshow('Displayed Image', image)\n\n    # Đợi một phím bất kỳ để đóng cửa sổ hiển thị\n    cv2.waitKey(0)\n\n    # Đóng tất cả các cửa sổ hiển thị\n    cv2.destroyAllWindows()\nelse:\n    print(\"Failed to load image. Check the path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 292,
    "level": "Nhóm 291-300",
    "title": "292 - Viết chương trình để hiển thị một ảnh",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để hiển thị một ảnh từ file. Việc này thường được thực hiện khi cần kiểm tra trực quan ảnh trước khi thực hiện các bước xử lý hoặc phân tích ảnh tiếp theo.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2  # Thư viện OpenCV để xử lý ảnh\n\n# Đường dẫn tới file ảnh\nimage_path = 'path/to/your/image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Hiển thị ảnh sử dụng OpenCV\n    cv2.imshow('Displayed Image', image)\n\n    # Đợi một phím bất kỳ để đóng cửa sổ hiển thị\n    cv2.waitKey(0)\n\n    # Đóng tất cả các cửa sổ hiển thị\n    cv2.destroyAllWindows()\nelse:\n    print(\"Failed to load image. Check the path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 293,
    "level": "Nhóm 291-300",
    "title": "293 - Viết chương trình để lưu một ảnh vào file",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để lưu một ảnh vào file. Việc này thường được sử dụng sau khi xử lý ảnh, như chỉnh sửa, nén, hoặc áp dụng các hiệu ứng đặc biệt và cần lưu kết quả vào file để sử dụng sau.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2  # Thư viện OpenCV để xử lý ảnh\n\n# Đường dẫn tới file ảnh cần đọc\ninput_image_path = 'path/to/your/input_image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(input_image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Đường dẫn và tên file để lưu ảnh\n    output_image_path = 'path/to/your/output_image.jpg'\n    \n    # Lưu ảnh vào file sử dụng OpenCV\n    cv2.imwrite(output_image_path, image)\n    \n    print(f\"Image saved successfully at {output_image_path}\")\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 294,
    "level": "Nhóm 291-300",
    "title": "294 - Viết chương trình để chuyển đổi ảnh màu thành ảnh xám",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để chuyển đổi một ảnh màu thành ảnh xám. Một ảnh màu thường có 3 kênh màu (đỏ, lục, lam - RGB), trong khi ảnh xám chỉ có một kênh, với mỗi pixel đại diện cho độ sáng từ đen đến trắng.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2  # Thư viện OpenCV để xử lý ảnh\n\n# Đường dẫn tới file ảnh màu\nimage_path = 'path/to/your/color_image.jpg'\n\n# Đọc ảnh màu từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Chuyển đổi ảnh màu thành ảnh xám\n    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)\n    \n    # Hiển thị ảnh xám\n    cv2.imshow('Grayscale Image', gray_image)\n\n    # Lưu ảnh xám vào file\n    gray_image_path = 'path/to/your/gray_image.jpg'\n    cv2.imwrite(gray_image_path, gray_image)\n    \n    # Đợi một phím bất kỳ để đóng cửa sổ hiển thị\n    cv2.waitKey(0)\n    cv2.destroyAllWindows()\n\n    print(f\"Grayscale image saved successfully at {gray_image_path}\")\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 295,
    "level": "Nhóm 291-300",
    "title": "295 - Viết chương trình để làm mờ ảnh",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để làm mờ một ảnh. Làm mờ ảnh có thể được thực hiện thông qua nhiều phương pháp khác nhau như làm mờ Gaussian, làm mờ trung bình, làm mờ qua bộ lọc median, v.v. Mỗi phương pháp đều có cách thức và đặc điểm riêng.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2  # Thư viện OpenCV để xử lý ảnh\n\n# Đường dẫn tới file ảnh\nimage_path = 'path/to/your/image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Chọn kích thước kernel cho bộ lọc làm mờ (ví dụ: 15x15)\n    kernel_size = (15, 15)\n    \n    # Làm mờ ảnh sử dụng bộ lọc Gaussian\n    blurred_image = cv2.GaussianBlur(image, kernel_size, 0)\n    \n    # Hiển thị ảnh gốc và ảnh đã làm mờ\n    cv2.imshow('Original Image', image)\n    cv2.imshow('Blurred Image', blurred_image)\n\n    # Lưu ảnh đã làm mờ vào file\n    blurred_image_path = 'path/to/your/blurred_image.jpg'\n    cv2.imwrite(blurred_image_path, blurred_image)\n    \n    # Đợi một phím bất kỳ để đóng cửa sổ hiển thị\n    cv2.waitKey(0)\n    cv2.destroyAllWindows()\n\n    print(f\"Blurred image saved successfully at {blurred_image_path}\")\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 296,
    "level": "Nhóm 291-300",
    "title": "296 - Viết chương trình để phát hiện cạnh trong ảnh",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để phát hiện cạnh trong ảnh. Điều này có nghĩa là chúng ta sẽ xác định và làm nổi bật các khu vực trong ảnh nơi cường độ màu thay đổi mạnh, thường là các cạnh của các đối tượng.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2  # Thư viện OpenCV để xử lý ảnh\n\n# Đường dẫn tới file ảnh\nimage_path = 'path/to/your/image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Chuyển đổi ảnh màu sang ảnh xám\n    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)\n    \n    # Áp dụng bộ lọc Canny để phát hiện cạnh\n    edges = cv2.Canny(gray_image, threshold1=100, threshold2=200)\n    \n    # Hiển thị ảnh gốc và ảnh đã phát hiện cạnh\n    cv2.imshow('Original Image', image)\n    cv2.imshow('Edge Detected Image', edges)\n\n    # Lưu ảnh đã phát hiện cạnh vào file\n    edges_image_path = 'path/to/your/edges_image.jpg'\n    cv2.imwrite(edges_image_path, edges)\n    \n    # Đợi một phím bất kỳ để đóng cửa sổ hiển thị\n    cv2.waitKey(0)\n    cv2.destroyAllWindows()\n\n    print(f\"Edge detected image saved successfully at {edges_image_path}\")\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 297,
    "level": "Nhóm 291-300",
    "title": "297 - Viết chương trình để lọc ảnh",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để lọc ảnh. Điều này có nghĩa là áp dụng các bộ lọc khác nhau lên ảnh để đạt được hiệu ứng nhất định, như làm mờ, làm sắc nét hoặc chuyển đổi ảnh sang màu xám.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "# Các thư viện cần thiết\nimport cv2\nimport numpy as np\nfrom matplotlib import pyplot as plt\n\n# Đọc ảnh từ file\nimage = cv2.imread('path_to_image.jpg')\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Áp dụng bộ lọc Gaussian Blur\n    blurred_image = cv2.GaussianBlur(image, (15, 15), 0)\n\n    # Áp dụng bộ lọc Sharpening\n    kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])\n    sharpened_image = cv2.filter2D(image, -1, kernel)\n\n    # Chuyển đổi ảnh sang màu xám\n    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)\n\n    # Hiển thị ảnh gốc và ảnh đã lọc\n    plt.figure(figsize=(10, 10))\n\n    plt.subplot(2, 2, 1)\n    plt.title('Original Image')\n    plt.imshow(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))\n\n    plt.subplot(2, 2, 2)\n    plt.title('Gaussian Blur')\n    plt.imshow(cv2.cvtColor(blurred_image, cv2.COLOR_BGR2RGB))\n\n    plt.subplot(2, 2, 3)\n    plt.title('Sharpened Image')\n    plt.imshow(cv2.cvtColor(sharpened_image, cv2.COLOR_BGR2RGB))\n\n    plt.subplot(2, 2, 4)\n    plt.title('Grayscale Image')\n    plt.imshow(gray_image, cmap='gray')\n\n    plt.show()\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 298,
    "level": "Nhóm 291-300",
    "title": "298 - Viết chương trình để thay đổi kích thước ảnh",
    "desc": "Đề bài yêu cầu chúng ta viết một chương trình Python để thay đổi kích thước ảnh. Điều này có nghĩa là chúng ta sẽ thay đổi chiều rộng và chiều cao của ảnh theo một tỷ lệ hoặc kích thước cụ thể.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2\nfrom matplotlib import pyplot as plt\n\n# Đường dẫn tới file ảnh\nimage_path = 'path_to_image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    # Kích thước mới (chiều rộng và chiều cao)\n    new_width = 800\n    new_height = 600\n\n    # Thay đổi kích thước ảnh\n    resized_image = cv2.resize(image, (new_width, new_height))\n\n    # Hiển thị ảnh gốc và ảnh đã thay đổi kích thước\n    plt.figure(figsize=(10, 10))\n\n    plt.subplot(1, 2, 1)\n    plt.title('Original Image')\n    plt.imshow(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))\n\n    plt.subplot(1, 2, 2)\n    plt.title('Resized Image')\n    plt.imshow(cv2.cvtColor(resized_image, cv2.COLOR_BGR2RGB))\n\n    plt.show()\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 299,
    "level": "Nhóm 291-300",
    "title": "299 - Viết chương trình để cắt ảnh",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để cắt ảnh thành các hình vuông, tam giác và hình tròn. Điều này có nghĩa là chúng ta sẽ tạo ra các hình dạng đó từ ảnh và lưu lại hoặc hiển thị chúng.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2\nimport numpy as np\nfrom matplotlib import pyplot as plt\n\n# Đường dẫn tới file ảnh\nimage_path = 'path_to_image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    height, width, _ = image.shape\n    \n    # Kích thước hình vuông\n    square_size = min(height, width) // 3\n    \n    # Cắt hình vuông\n    square = image[:square_size, :square_size]\n\n    # Tạo mặt nạ cho hình tròn\n    mask_circle = np.zeros((height, width), dtype=np.uint8)\n    center = (width // 2, height // 2)\n    radius = min(center[0], center[1], height - center[1], width - center[0]) // 2\n    cv2.circle(mask_circle, center, radius, 255, -1)\n    \n    # Ứng dụng mặt nạ hình tròn\n    circle = cv2.bitwise_and(image, image, mask=mask_circle)\n    circle = circle[center[1] - radius:center[1] + radius, center[0] - radius:center[0] + radius]\n\n    # Tạo mặt nạ cho hình tam giác\n    mask_triangle = np.zeros((height, width), dtype=np.uint8)\n    points = np.array([[width // 2, height // 4], [width // 4, 3 * height // 4], [3 * width // 4, 3 * height // 4]])\n    cv2.drawContours(mask_triangle, [points], 0, 255, -1)\n    \n    # Ứng dụng mặt nạ hình tam giác\n    triangle = cv2.bitwise_and(image, image, mask=mask_triangle)\n    triangle = triangle[height // 4:3 * height // 4, width // 4:3 * width // 4]\n\n    # Hiển thị ảnh gốc và ảnh đã cắt\n    plt.figure(figsize=(10, 10))\n\n    plt.subplot(2, 2, 1)\n    plt.title('Original Image')\n    plt.imshow(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))\n\n    plt.subplot(2, 2, 2)\n    plt.title('Square')\n    plt.imshow(cv2.cvtColor(square, cv2.COLOR_BGR2RGB))\n\n    plt.subplot(2, 2, 3)\n    plt.title('Circle')\n    plt.imshow(cv2.cvtColor(circle, cv2.COLOR_BGR2RGB))\n\n    plt.subplot(2, 2, 4)\n    plt.title('Triangle')\n    plt.imshow(cv2.cvtColor(triangle, cv2.COLOR_BGR2RGB))\n\n    plt.show()\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  },
  {
    "id": 300,
    "level": "Nhóm 291-300",
    "title": "300 - Viết chương trình để xoay ảnh",
    "desc": "Bài tập yêu cầu chúng ta viết một chương trình Python để xoay ảnh với các góc khác nhau: 30, 60, 90, và 180 độ. Điều này có nghĩa là chúng ta sẽ xoay ảnh theo các góc cho trước và hiển thị hoặc lưu lại các ảnh đã xoay.",
    "hint": "Đọc kỹ đề bài và tham khảo đáp án mẫu.",
    "starter": "# Viết code Python của bạn tại đây\n",
    "solution": "import cv2\nimport numpy as np\nfrom matplotlib import pyplot as plt\n\n# Đường dẫn tới file ảnh\nimage_path = 'path_to_image.jpg'\n\n# Đọc ảnh từ file\nimage = cv2.imread(image_path)\n\n# Kiểm tra xem ảnh đã được đọc thành công chưa\nif image is not None:\n    def rotate_image(image, angle):\n        height, width = image.shape[:2]\n        center = (width // 2, height // 2)\n        matrix = cv2.getRotationMatrix2D(center, angle, 1.0)\n        rotated_image = cv2.warpAffine(image, matrix, (width, height))\n        return rotated_image\n\n    # Xoay ảnh với các góc khác nhau\n    angles = [30, 60, 90, 180]\n    rotated_images = [rotate_image(image, angle) for angle in angles]\n\n    # Hiển thị ảnh gốc và ảnh đã xoay\n    plt.figure(figsize=(15, 10))\n\n    plt.subplot(2, 3, 1)\n    plt.title('Original Image')\n    plt.imshow(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))\n\n    for i, angle in enumerate(angles):\n        plt.subplot(2, 3, i+2)\n        plt.title(f'Rotated {angle} degrees')\n        plt.imshow(cv2.cvtColor(rotated_images[i], cv2.COLOR_BGR2RGB))\n\n    plt.show()\nelse:\n    print(\"Failed to load image. Check the input path and file format.\")",
    "tests": [
      {
        "input": "",
        "expected": ""
      }
    ]
  }
];
// === TỰ ĐỘNG BỔ SUNG TESTS CHO 20 BÀI ĐẦU TIÊN ===
// === BỘ TEST CASES CHUẨN 100% CHO 20 BÀI ĐẦU TIÊN ===
const NEW_TESTS = [
  // 001: Kiểm tra số nguyên dương hay âm
  {
    id: 1,
    tests: [
      { input: "4", expected: "Nhập một số nguyên: Số bạn nhập là số dương." },
      { input: "-7", expected: "Nhập một số nguyên: Số bạn nhập là số âm." },
      { input: "0", expected: "Nhập một số nguyên: Số bạn nhập là số không (không phải dương cũng không phải âm)." }
    ]
  },

  // 002: Kiểm tra số chẵn hay lẻ
  {
    id: 2,
    tests: [
      { input: "4", expected: "Nhập một số nguyên: Số bạn nhập là số chẵn." },
      { input: "5", expected: "Nhập một số nguyên: Số bạn nhập là số lẻ." },
      { input: "0", expected: "Nhập một số nguyên: Số bạn nhập là số chẵn." }
    ]
  },

  // 003: Tìm số lớn nhất trong ba số
  {
    id: 3,
    tests: [
      { input: "3\n7\n5", expected: "Nhập số nguyên thứ nhất: Nhập số nguyên thứ hai: Nhập số nguyên thứ ba: Số lớn nhất trong ba số là: 7" },
      { input: "-1\n-5\n-2", expected: "Nhập số nguyên thứ nhất: Nhập số nguyên thứ hai: Nhập số nguyên thứ ba: Số lớn nhất trong ba số là: -1" },
      { input: "10\n10\n4", expected: "Nhập số nguyên thứ nhất: Nhập số nguyên thứ hai: Nhập số nguyên thứ ba: Số lớn nhất trong ba số là: 10" }
    ]
  },

  // 004: Tính tiền taxi dựa trên số km đã đi
  {
    id: 4,
    tests: [
      { input: "1", expected: "Nhập số km đã đi: Tổng tiền taxi là: 10000 VNĐ" },
      { input: "5", expected: "Nhập số km đã đi: Tổng tiền taxi là: 44000.0 VNĐ" },
      { input: "12", expected: "Nhập số km đã đi: Tổng tiền taxi là: 101500.0 VNĐ" }
    ]
  },

  // 005: Tính điểm trung bình và xếp loại học sinh
  {
    id: 5,
    tests: [
      { input: "2\n9\n8", expected: "Nhập số lượng môn học: Nhập điểm môn học thứ 1: Nhập điểm môn học thứ 2: Điểm trung bình: 8.50\nXếp loại: Xuất sắc" },
      { input: "3\n7\n7\n7", expected: "Nhập số lượng môn học: Nhập điểm môn học thứ 1: Nhập điểm môn học thứ 2: Nhập điểm môn học thứ 3: Điểm trung bình: 7.00\nXếp loại: Giỏi" },
      { input: "2\n5\n6", expected: "Nhập số lượng môn học: Nhập điểm môn học thứ 1: Nhập điểm môn học thứ 2: Điểm trung bình: 5.50\nXếp loại: Khá" }
    ]
  },

  // 006: In bảng cửu chương từ 1 đến 10 (không có input)
  {
    id: 6,
    tests: [
      {
        input: "",
        expected:
          "Bảng cửu chương 1:\n1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10\n\n" +
          "Bảng cửu chương 2:\n2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18\n2 x 10 = 20\n\n" +
          "Bảng cửu chương 3:\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30\n\n" +
          "Bảng cửu chương 4:\n4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12\n4 x 4 = 16\n4 x 5 = 20\n4 x 6 = 24\n4 x 7 = 28\n4 x 8 = 32\n4 x 9 = 36\n4 x 10 = 40\n\n" +
          "Bảng cửu chương 5:\n5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50\n\n" +
          "Bảng cửu chương 6:\n6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60\n\n" +
          "Bảng cửu chương 7:\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70\n\n" +
          "Bảng cửu chương 8:\n8 x 1 = 8\n8 x 2 = 16\n8 x 3 = 24\n8 x 4 = 32\n8 x 5 = 40\n8 x 6 = 48\n8 x 7 = 56\n8 x 8 = 64\n8 x 9 = 72\n8 x 10 = 80\n\n" +
          "Bảng cửu chương 9:\n9 x 1 = 9\n9 x 2 = 18\n9 x 3 = 27\n9 x 4 = 36\n9 x 5 = 45\n9 x 6 = 54\n9 x 7 = 63\n9 x 8 = 72\n9 x 9 = 81\n9 x 10 = 90\n\n" +
          "Bảng cửu chương 10:\n10 x 1 = 10\n10 x 2 = 20\n10 x 3 = 30\n10 x 4 = 40\n10 x 5 = 50\n10 x 6 = 60\n10 x 7 = 70\n10 x 8 = 80\n10 x 9 = 90\n10 x 10 = 100"
      }
    ]
  },

  // 007: Kiểm tra năm nhuận
  {
    id: 7,
    tests: [
      { input: "2024", expected: "Nhập một năm: Năm 2024 là năm nhuận." },
      { input: "2023", expected: "Nhập một năm: Năm 2023 không phải là năm nhuận." },
      { input: "1900", expected: "Nhập một năm: Năm 1900 không phải là năm nhuận." },
      { input: "2000", expected: "Nhập một năm: Năm 2000 là năm nhuận." }
    ]
  },

  // 008: Đếm số lượng số chẵn và lẻ trong danh sách
  {
    id: 8,
    tests: [
      { input: "1 2 3 4 5", expected: "Nhập các số nguyên, cách nhau bằng dấu cách: Số lượng số chẵn: 2\nSố lượng số lẻ: 3" },
      { input: "2 4 6", expected: "Nhập các số nguyên, cách nhau bằng dấu cách: Số lượng số chẵn: 3\nSố lượng số lẻ: 0" },
      { input: "1 3 5 7", expected: "Nhập các số nguyên, cách nhau bằng dấu cách: Số lượng số chẵn: 0\nSố lượng số lẻ: 4" }
    ]
  },

  // 009: In tất cả các số nguyên tố từ 1 đến 100 (không có input)
  {
    id: 9,
    tests: [
      { input: "", expected: "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97" }
    ]
  },

  // 010: Tìm ước số chung lớn nhất (USCLN) của hai số
  {
    id: 10,
    tests: [
      { input: "12\n18", expected: "Nhập số thứ nhất: Nhập số thứ hai: Ước số chung lớn nhất của 12 và 18 là: 6" },
      { input: "7\n13", expected: "Nhập số thứ nhất: Nhập số thứ hai: Ước số chung lớn nhất của 7 và 13 là: 1" },
      { input: "24\n36", expected: "Nhập số thứ nhất: Nhập số thứ hai: Ước số chung lớn nhất của 24 và 36 là: 12" }
    ]
  },

  // 011: Tính giai thừa của một số
  {
    id: 11,
    tests: [
      { input: "5", expected: "Nhập một số nguyên dương: Giai thừa của 5 là: 120" },
      { input: "0", expected: "Nhập một số nguyên dương: Giai thừa của 0 là: 1" },
      { input: "-3", expected: "Nhập một số nguyên dương: Giai thừa không xác định cho số âm" }
    ]
  },

  // 012: Tính tổng các số từ 1 đến n
  {
    id: 12,
    tests: [
      { input: "5", expected: "Nhập một số nguyên dương: Tổng các số từ 1 đến 5 là: 15" },
      { input: "10", expected: "Nhập một số nguyên dương: Tổng các số từ 1 đến 10 là: 55" },
      { input: "0", expected: "Nhập một số nguyên dương: Vui lòng nhập một số nguyên dương lớn hơn hoặc bằng 1." }
    ]
  },

  // 013: Kiểm tra số nguyên tố
  {
    id: 13,
    tests: [
      { input: "2", expected: "Nhập một số nguyên: 2 là số nguyên tố." },
      { input: "17", expected: "Nhập một số nguyên: 17 là số nguyên tố." },
      { input: "1", expected: "Nhập một số nguyên: 1 không phải là số nguyên tố." },
      { input: "15", expected: "Nhập một số nguyên: 15 không phải là số nguyên tố." }
    ]
  },

  // 014: Tìm số lớn nhất trong một danh sách
  {
    id: 14,
    tests: [
      { input: "1 5 3 9 2", expected: "Nhập các số, cách nhau bởi dấu cách: Số lớn nhất trong danh sách là: 9.0" },
      { input: "-10 -3 -7", expected: "Nhập các số, cách nhau bởi dấu cách: Số lớn nhất trong danh sách là: -3.0" },
      { input: "4.5 2.1 4.5", expected: "Nhập các số, cách nhau bởi dấu cách: Số lớn nhất trong danh sách là: 4.5" }
    ]
  },

  // 015: Tính tổng các chữ số của một số
  {
    id: 15,
    tests: [
      { input: "1234", expected: "Nhập một số nguyên: Tổng các chữ số của 1234 là: 10" },
      { input: "-505", expected: "Nhập một số nguyên: Tổng các chữ số của -505 là: 10" },
      { input: "0", expected: "Nhập một số nguyên: Tổng các chữ số của 0 là: 0" }
    ]
  },

  // 016: Kiểm tra chuỗi palindrome
  {
    id: 16,
    tests: [
      { input: "radar", expected: 'Nhập một chuỗi: "radar" là palindrome.' },
      { input: "python", expected: 'Nhập một chuỗi: "python" không phải là palindrome.' },
      { input: "A man a plan a canal Panama", expected: 'Nhập một chuỗi: "A man a plan a canal Panama" là palindrome.' }
    ]
  },

  // 017: Tính lũy thừa của một số
  {
    id: 17,
    tests: [
      { input: "2\n3", expected: "Nhập cơ số: Nhập số mũ: 2.0 ^ 3 = 8.0" },
      { input: "5\n0", expected: "Nhập cơ số: Nhập số mũ: 5.0 ^ 0 = 1" },
      { input: "2\n-2", expected: "Nhập cơ số: Nhập số mũ: 2.0 ^ -2 = 0.25" }
    ]
  },

  // 018: Chuyển đổi độ C sang độ F
  {
    id: 18,
    tests: [
      { input: "0", expected: "Nhập nhiệt độ tính bằng độ Celsius: 0.0°C bằng 32.0°F" },
      { input: "100", expected: "Nhập nhiệt độ tính bằng độ Celsius: 100.0°C bằng 212.0°F" },
      { input: "37", expected: "Nhập nhiệt độ tính bằng độ Celsius: 37.0°C bằng 98.6°F" }
    ]
  },

  // 019: Tính chu vi và diện tích hình tròn
  {
    id: 19,
    tests: [
      { input: "1", expected: "Nhập bán kính của hình tròn: Chu vi của hình tròn là: 6.283185307179586\nDiện tích của hình tròn là: 3.141592653589793" },
      { input: "0", expected: "Nhập bán kính của hình tròn: Chu vi của hình tròn là: 0.0\nDiện tích của hình tròn là: 0.0" },
      { input: "-2", expected: "Nhập bán kính của hình tròn: Bán kính phải là một số không âm." }
    ]
  },

  // 020: Tính chu vi và diện tích hình chữ nhật
  {
    id: 20,
    tests: [
      { input: "4\n5", expected: "Nhập chiều dài của hình chữ nhật: Nhập chiều rộng của hình chữ nhật: Chu vi của hình chữ nhật là: 18.0\nDiện tích của hình chữ nhật là: 20.0" },
      { input: "2.5\n4", expected: "Nhập chiều dài của hình chữ nhật: Nhập chiều rộng của hình chữ nhật: Chu vi của hình chữ nhật là: 13.0\nDiện tích của hình chữ nhật là: 10.0" },
      { input: "-3\n5", expected: "Nhập chiều dài của hình chữ nhật: Nhập chiều rộng của hình chữ nhật: Chiều dài và chiều rộng phải là những số không âm." }
    ]
  }
];

if (Array.isArray(window.ALL_300_PROBLEMS)) {
  NEW_TESTS.forEach(item => {
    const problem = window.ALL_300_PROBLEMS.find(p => Number(p.id) === item.id);
    if (problem) {
      problem.tests = item.tests;
    }
  });
}