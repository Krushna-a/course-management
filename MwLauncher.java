public class MwLauncher {
    public static void main(String[] args) throws Exception {
        System.setProperty("maven.multiModuleProjectDirectory", "C:\\Users\\user\\Downloads\\oop cp\\course-management");
        org.apache.maven.wrapper.MavenWrapperMain.main(args);
    }
}
